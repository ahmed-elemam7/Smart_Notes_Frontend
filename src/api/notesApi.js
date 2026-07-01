import axiosInstance from "./axiosInstance.js";

export const ping = () => axiosInstance.get("/health").then((r) => r.data);

const normalizeNote = (note) => {
  if (!note || typeof note !== "object") return note;
  return { ...note, id: note.id ?? note._id };
};

const normalizeNotesResponse = (payload) => {
  if (Array.isArray(payload)) return payload.map(normalizeNote);
  if (payload?.items) {
    const items = payload.items.map(normalizeNote);
    return { ...payload, items, data: items };
  }
  if (payload?.data && Array.isArray(payload.data)) {
    const data = payload.data.map(normalizeNote);
    return { ...payload, data, items: data };
  }
  return normalizeNote(payload);
};

export const fetchNotes = (params) =>
  axiosInstance.get("/notes", { params }).then((r) => normalizeNotesResponse(r.data));

export const fetchNoteById = (id) =>
  axiosInstance.get(`/notes/${id}`).then((r) => normalizeNote(r.data));

export const createNote = (data) =>
  axiosInstance.post("/notes", data).then((r) => normalizeNote(r.data));

export const updateNote = ({ id, ...data }) =>
  axiosInstance.patch(`/notes/${id}`, data).then((r) => normalizeNote(r.data));

export const deleteNote = (id) =>
  axiosInstance.delete(`/notes/${id}`).then((r) => normalizeNote(r.data));

export const togglePinNote = (id, isPinned) =>
  axiosInstance.patch(`/notes/${id}`, { isPinned }).then((r) => normalizeNote(r.data));
