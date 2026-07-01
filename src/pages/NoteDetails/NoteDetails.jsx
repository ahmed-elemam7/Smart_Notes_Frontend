import { useState } from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { fetchNoteById, deleteNote, updateNote } from "../../api/notesApi.js";
import { Loader } from "../../components/Loader/Loader.jsx";
import { ConfirmModal } from "../../components/ConfirmModal/ConfirmModal.jsx";
import { pushToast } from "../../store/toastSlice.js";
import { formatDate } from "../../utils/helpers.js";
import "./NoteDetails.css";

export default function NoteDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const [confirm, setConfirm] = useState(false);

  const { data: note, isLoading, isError, error } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  const mutation = useMutation({
    mutationFn: () => deleteNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      dispatch(pushToast({ variant: "success", title: "Deleted", message: "Note removed." }));
      navigate("/notes");
    },
    onError: () => dispatch(pushToast({ variant: "danger", title: "Delete failed", message: "Try again." })),
  });

  const archiveMutation = useMutation({
    mutationFn: (status) => updateNote({ id, status }),
    onSuccess: (updatedNote) => {
      queryClient.setQueryData(["note", id], updatedNote);
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      const isArchived = updatedNote.status === "archived";
      dispatch(pushToast({
        variant: "success",
        title: isArchived ? "Archived" : "Restored",
        message: isArchived ? "Note archived." : "Note restored to active status."
      }));
    },
    onError: () => dispatch(pushToast({ variant: "danger", title: "Update failed", message: "Could not update note status." })),
  });

  if (isLoading) return <Loader />;
  if (isError) return (
    <div className="snw-empty">
      <i className="bi bi-exclamation-triangle" />
      <p className="mt-3">{error?.message || "Failed to load note."}</p>
    </div>
  );
  if (!note) return null;

  return (
    <div className="snw-note-details">
      <Button as={Link} to="/notes" variant="link" className="snw-back-button">
        <i className="bi bi-arrow-left" />Back
      </Button>
      <Card className="snw-card">
        <Card.Body className="p-4 p-md-5">
          <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
            <div>
              <Badge bg="" className="snw-badge mb-2">{note.category || "General"}</Badge>
              <h2 className="mb-1">{note.title}</h2>
              <small className="snw-muted">Updated {formatDate(note.updatedAt || note.createdAt)}</small>
            </div>
            <div className="d-flex gap-2">
              <Button
                variant={note.status === "archived" ? "outline-success" : "outline-warning"}
                onClick={() => archiveMutation.mutate(note.status === "archived" ? "active" : "archived")}
                disabled={archiveMutation.isPending}
                title={note.status === "archived" ? "Restore note" : "Archive note"}
              >
                <i className={`bi ${note.status === "archived" ? "bi-archive-fill" : "bi-archive"} me-1`} />
                {note.status === "archived" ? "Restore" : "Archive"}
              </Button>
              <Button as={Link} to={`/notes/${id}/edit`} variant="outline-primary">
                <i className="bi bi-pencil me-1" />Edit
              </Button>
              <Button variant="outline-danger" onClick={() => setConfirm(true)}>
                <i className="bi bi-trash me-1" />Delete
              </Button>
            </div>
          </div>
          <hr className="snw-divider my-4" />
          <div className="snw-note-content">{note.content}</div>
        </Card.Body>
      </Card>

      <ConfirmModal
        show={confirm}
        title="Delete note?"
        message={`"${note.title}" will be permanently deleted.`}
        confirmLabel="Delete"
        loading={mutation.isPending}
        onCancel={() => setConfirm(false)}
        onConfirm={() => mutation.mutate()}
      />
    </div>
  );
}
