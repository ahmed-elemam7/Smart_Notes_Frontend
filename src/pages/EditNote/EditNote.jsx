import { Card } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { fetchNoteById, updateNote } from "../../api/notesApi.js";
import { pushToast } from "../../store/toastSlice.js";
import { Loader } from "../../components/Loader/Loader.jsx";
import NoteForm from "../CreateNote/NoteForm.jsx";
import "./EditNote.css";

export default function EditNote() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  const { data: note, isLoading, isError, error } = useQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  const mutation = useMutation({
    mutationFn: (data) => updateNote({ id, ...data }),
    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey: ["note", id] });
      const previous = queryClient.getQueryData(["note", id]);
      queryClient.setQueryData(["note", id], (old) => ({ ...(old || {}), ...data, id }));
      return { previous };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.previous) queryClient.setQueryData(["note", id], ctx.previous);
      dispatch(pushToast({ variant: "danger", title: "Update failed", message: "Could not save changes." }));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      dispatch(pushToast({ variant: "success", title: "Saved", message: "Note updated." }));
      navigate(`/notes/${id}`);
    },
  });

  return (
    <div className="snw-edit-note">
      <h3 className="mb-3">Edit note</h3>
      <Card className="snw-card">
        <Card.Body className="p-4">
          {isLoading ? (
            <Loader />
          ) : isError ? (
            <div className="snw-empty">
              <i className="bi bi-exclamation-triangle" />
              <p className="mt-3">{error?.message || "Failed to load note."}</p>
            </div>
          ) : (
            <NoteForm
              initial={note}
              submitting={mutation.isPending}
              onSubmit={mutation.mutate}
              onCancel={() => navigate(-1)}
              submitLabel="Save changes"
            />
          )}
        </Card.Body>
      </Card>
    </div>
  );
}
