import { Row, Col, Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { fetchNotes, togglePinNote, updateNote } from "../../api/notesApi.js";
import { pushToast } from "../../store/toastSlice.js";
import { NoteCard } from "../../components/NoteCard/NoteCard.jsx";
import { Loader } from "../../components/Loader/Loader.jsx";
import { useAuth } from "../../hooks/useAuth.js";
import { NOTE_CATEGORIES } from "../../utils/constants.js";
import "./Dashboard.css";

export default function Dashboard() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["notes", { dashboard: true }],
    queryFn: () => fetchNotes({ page: 1, pageSize: 6, sortBy: "updatedAt", sortDir: "desc" }),
  });
  const notes = Array.isArray(data) ? data : data?.items || data?.data || [];
  const total = data?.total ?? notes.length;

  const pinMutation = useMutation({
    mutationFn: ({ id, isPinned }) => togglePinNote(id, isPinned),
    onMutate: async ({ id, isPinned }) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] });
      const previous = queryClient.getQueriesData({ queryKey: ["notes"] });
      queryClient.setQueriesData({ queryKey: ["notes"] }, (old) => {
        if (!old) return old;
        const normalize = (list) => list.map((item) => (item.id === id ? { ...item, isPinned } : item));
        if (Array.isArray(old)) return normalize(old);
        const items = normalize(old.items || old.data || []);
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

  const handleTogglePin = (id, isPinned) => {
    pinMutation.mutate({ id, isPinned });
  };

  const archiveMutation = useMutation({
    mutationFn: ({ id, status }) => updateNote({ id, status }),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: ["notes"] });
      const previous = queryClient.getQueriesData({ queryKey: ["notes"] });
      queryClient.setQueriesData({ queryKey: ["notes"] }, (old) => {
        if (!old) return old;
        const normalize = (list) => list.map((item) => (item.id === id ? { ...item, status } : item));
        if (Array.isArray(old)) return normalize(old);
        const items = normalize(old.items || old.data || []);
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
      const isArchived = updatedNote?.status === "archived";
      dispatch(pushToast({
        variant: "success",
        title: isArchived ? "Archived" : "Restored",
        message: isArchived ? "Note archived." : "Note restored."
      }));
    },
  });

  const handleToggleArchive = (id, status) => {
    archiveMutation.mutate({ id, status });
  };

  const activeCategoriesCount = new Set(notes.map((n) => n.category).filter(Boolean)).size;
  const activeCount = notes.filter((n) => n.status === "active").length;
  const archivedCount = notes.filter((n) => n.status === "archived").length;

  const stats = [
    { label: "Total notes", value: total, icon: "bi-journal-text", color: "primary" },
    { label: "Active categories", value: activeCategoriesCount, icon: "bi-tags", color: "warning" },
    { label: "Pinned notes", value: notes.filter((n) => n.isPinned).length, icon: "bi-pin-angle", color: "danger" },
    { label: "Active notes", value: activeCount, icon: "bi-journal-check", color: "success" },
    { label: "Archived notes", value: archivedCount, icon: "bi-archive", color: "info" },
  ];

  return (
    <div className="snw-dashboard">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 gap-2">
        <div>
          <h2 className="mb-1">Hello, {user?.name || user?.email?.split("@")[0] || "there"} 👋</h2>
          <p className="snw-muted mb-0">Here's a quick look at your workspace.</p>
        </div>
      </div>

      <Row xs={1} sm={2} md={3} lg={5} className="g-3 mb-5">
        {stats.map((s) => (
          <Col key={s.label}>
            <Card className="snw-card snw-stat">
              <Card.Body className="d-flex align-items-center gap-3">
                <div className={`snw-stat-icon text-${s.color}`}><i className={`bi ${s.icon}`} /></div>
                <div>
                  <div className="snw-muted small">{s.label}</div>
                  <div className="snw-stat-value">{s.value}</div>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Recent notes</h5>
        <Link to="/notes" className="small">View all <i className="bi bi-arrow-right" /></Link>
      </div>

      {isLoading ? (
        <Loader />
      ) : isError ? (
        <div className="snw-empty"><i className="bi bi-exclamation-triangle" /><p className="mt-3">Could not load notes.</p></div>
      ) : notes.length === 0 ? (
        <div className="snw-empty">
          <i className="bi bi-journal-plus" />
          <h5 className="mt-3">No notes yet</h5>
          <p>Create your first note to get started.</p>
          <Button as={Link} to="/notes/new" variant="primary">Create note</Button>
        </div>
      ) : (
        <Row className="g-3">
          {notes.slice(0, 6).map((n) => (
            <Col md={6} xl={4} key={n.id}>
              <NoteCard note={n} onDelete={() => {}} onTogglePin={handleTogglePin} onToggleArchive={handleToggleArchive} />
            </Col>
          ))}
        </Row>
      )}
    </div>
  );
}
