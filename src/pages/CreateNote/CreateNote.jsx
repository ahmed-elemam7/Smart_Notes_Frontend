import { Card } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { createNote } from "../../api/notesApi.js";
import { pushToast } from "../../store/toastSlice.js";
import NoteForm from "./NoteForm.jsx";
import "./CreateNote.css";

export default function CreateNote() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createNote,
    onSuccess: (note) => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      dispatch(pushToast({ variant: "success", title: "Created", message: "Note created." }));
      navigate(note?.id ? `/notes/${note.id}` : "/notes");
    },
    onError: (err) => dispatch(pushToast({
      variant: "danger", title: "Create failed",
      message: err?.response?.data?.message || err.message,
    })),
  });

  return (
    <div className="snw-create-note">
      <h3 className="mb-3">Create note</h3>
      <Card className="snw-card">
        <Card.Body className="p-4">
          <NoteForm submitting={mutation.isPending} onSubmit={mutation.mutate} onCancel={() => navigate(-1)} />
        </Card.Body>
      </Card>
    </div>
  );
}
