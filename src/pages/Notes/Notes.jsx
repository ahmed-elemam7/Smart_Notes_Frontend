import { useMemo, useState } from "react";
import { Row, Col, Button, Pagination } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchNotes, deleteNote, togglePinNote, updateNote } from "../../api/notesApi.js";
import { selectNotesFilters } from "../../store/notesSelectors.js";
import { setSearch, setPage } from "../../store/notesSlice.js";
import { useDebounce } from "../../hooks/useDebounce.js";
import { Sidebar } from "../../components/Sidebar/Sidebar.jsx";
import { SearchBar } from "../../components/SearchBar/SearchBar.jsx";
import { NoteCard } from "../../components/NoteCard/NoteCard.jsx";
import { Loader } from "../../components/Loader/Loader.jsx";
import { ConfirmModal } from "../../components/ConfirmModal/ConfirmModal.jsx";
import { pushToast } from "../../store/toastSlice.js";
import { PAGE_SIZE } from "../../utils/constants.js";
import "./Notes.css";

export default function Notes() {
  const dispatch = useDispatch();
  const filters = useSelector(selectNotesFilters);
  const debouncedSearch = useDebounce(filters.search, 400);
  const queryClient = useQueryClient();
  const [toDelete, setToDelete] = useState(null);

  const fetchParams = useMemo(() => ({
    ...(filters.status !== "all" && { status: filters.status }),
    ...(filters.category !== "all" && { category: filters.category }),
  }), [filters.status, filters.category]);

  const { data, isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ["notes", fetchParams],
    queryFn: () => fetchNotes(fetchParams),
    placeholderData: (prev) => prev,
  });

  const rawNotes = data?.items || data?.data || data?.notes || (Array.isArray(data) ? data : []);
  const notesList = Array.isArray(rawNotes) ? rawNotes : [];

  const filteredNotes = useMemo(() => {
    let list = [...notesList];

    if (debouncedSearch) {
      const query = debouncedSearch.trim().toLowerCase();
      list = list.filter((note) =>
        [note.title, note.content, note.category]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(query))
      );
    }

    if (filters.category !== "all") {
      list = list.filter((note) => note.category === filters.category);
    }

    if (filters.status !== "all") {
      list = list.filter((note) => note.status === filters.status);
    }

    // Pinned notes always appear first; backend already handles updatedAt desc order.
    list.sort((a, b) => Number(!!b.isPinned) - Number(!!a.isPinned));

    return list;
  }, [notesList, debouncedSearch, filters.category, filters.status]);

  const notes = filteredNotes.slice((filters.page - 1) * PAGE_SIZE, filters.page * PAGE_SIZE);
  const total = filteredNotes.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const pinMutation = useMutation({
    mutationFn: ({ id, isPinned }) => togglePinNote(id, isPinned),
    onMutate: async ({ id, isPinned }) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] });
      const previous = queryClient.getQueriesData({ queryKey: ["notes"] });
      queryClient.setQueriesData({ queryKey: ["notes"] }, (old) => {
        if (!old) return old;
        const mapItem = (item) => (item.id === id ? { ...item, isPinned } : item);
        if (Array.isArray(old)) return old.map(mapItem);
        const items = (old.items || old.data || []).map(mapItem);
        return { ...old, items, data: items };
      });
      return { previous };
    },
    onError: (_e, _v, ctx) => {
      ctx?.previous?.forEach(([key, value]) => queryClient.setQueryData(key, value));
      dispatch(pushToast({ variant: "danger", title: "Pin update failed", message: "Could not update pin status." }));
    },
    onSuccess: (updatedNote) => {
      queryClient.setQueryData(["note", updatedNote?.id], updatedNote);
      dispatch(pushToast({ variant: "success", title: updatedNote?.isPinned ? "Pinned" : "Unpinned", message: updatedNote?.isPinned ? "Note pinned." : "Note unpinned." }));
    },
  });

  const archiveMutation = useMutation({
    mutationFn: ({ id, status }) => updateNote({ id, status }),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] });
      const previous = queryClient.getQueriesData({ queryKey: ["notes"] });
      queryClient.setQueriesData({ queryKey: ["notes"] }, (old) => {
        if (!old) return old;
        const mapItem = (item) => (item.id === id ? { ...item, status } : item);
        if (Array.isArray(old)) return old.map(mapItem);
        const items = (old.items || old.data || []).map(mapItem);
        return { ...old, items, data: items };
      });
      return { previous };
    },
    onError: (_e, _v, ctx) => {
      ctx?.previous?.forEach(([key, value]) => queryClient.setQueryData(key, value));
      dispatch(pushToast({ variant: "danger", title: "Update failed", message: "Could not update note status." }));
    },
    onSuccess: (updatedNote) => {
      queryClient.setQueryData(["note", updatedNote?.id], updatedNote);
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      const isArchived = updatedNote?.status === "archived";
      dispatch(pushToast({
        variant: "success",
        title: isArchived ? "Archived" : "Restored",
        message: isArchived ? "Note archived." : "Note restored to active status."
      }));
    },
  });

  const handleToggleArchive = (id, status) => {
    archiveMutation.mutate({ id, status });
  };

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] });
      const previous = queryClient.getQueriesData({ queryKey: ["notes"] });
      queryClient.setQueriesData({ queryKey: ["notes"] }, (old) => {
        if (!old) return old;
        if (Array.isArray(old)) return old.filter((n) => n.id !== id);
        const items = (old.items || old.data || []).filter((n) => n.id !== id);
        return { ...old, items, data: items, total: Math.max(0, (old.total || items.length) - 1) };
      });
      return { previous };
    },
    onError: (_e, _id, ctx) => {
      ctx?.previous?.forEach(([key, value]) => queryClient.setQueryData(key, value));
      dispatch(pushToast({ variant: "danger", title: "Delete failed", message: "Could not delete the note." }));
    },
    onSuccess: () => {
      dispatch(pushToast({ variant: "success", title: "Deleted", message: "Note removed." }));
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      setToDelete(null);
    },
  });

  const handleTogglePin = (id, isPinned) => {
    pinMutation.mutate({ id, isPinned });
  };

  return (
    <Row className="g-4 snw-notes-page">
      <Col lg={3}>
        <Sidebar />
      </Col>
      <Col lg={9}>
        <div className="d-flex flex-column flex-md-row gap-2 align-items-md-center justify-content-between mb-3">
          <div>
            <h3 className="mb-0">Your notes</h3>
            <small className="snw-muted">{total} total</small>
          </div>
        </div>

        <SearchBar value={filters.search} onChange={(v) => dispatch(setSearch(v))} />

        <div className="mt-4">
          {isLoading ? (
            <Loader />
          ) : isError ? (
            <div className="snw-empty">
              <i className="bi bi-exclamation-triangle" />
              <h5 className="mt-3">Something went wrong</h5>
              <p>{error?.message || "Could not load notes."}</p>
              <Button variant="outline-primary" onClick={() => refetch()}>Try again</Button>
            </div>
          ) : notes.length === 0 ? (
            <div className="snw-empty snw-notes-empty">
              <i className="bi bi-journal-x" />
              <h5 className="mt-3">No notes found</h5>
              <p>Try adjusting your filters, or create your first note.</p>
            </div>
          ) : (
            <>
              <Row className="g-3">
                {notes.map((n) => (
                  <Col md={6} xl={4} key={n.id}>
                    <NoteCard note={n} onDelete={setToDelete} onTogglePin={handleTogglePin} onToggleArchive={handleToggleArchive} />
                  </Col>
                ))}
              </Row>
              {totalPages > 1 && (
                <Pagination className="mt-4 justify-content-center">
                  <Pagination.Prev disabled={filters.page <= 1} onClick={() => dispatch(setPage(filters.page - 1))} />
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <Pagination.Item key={p} active={p === filters.page} onClick={() => dispatch(setPage(p))}>
                      {p}
                    </Pagination.Item>
                  ))}
                  <Pagination.Next disabled={filters.page >= totalPages} onClick={() => dispatch(setPage(filters.page + 1))} />
                </Pagination>
              )}
              {isFetching && <div className="text-center small snw-muted mt-2">Refreshing…</div>}
            </>
          )}
        </div>
      </Col>

      <ConfirmModal
        show={!!toDelete}
        title="Delete note?"
        message={toDelete ? `"${toDelete.title}" will be permanently deleted.` : ""}
        confirmLabel="Delete"
        loading={deleteMutation.isPending}
        onCancel={() => setToDelete(null)}
        onConfirm={() => deleteMutation.mutate(toDelete.id)}
      />
    </Row>
  );
}
