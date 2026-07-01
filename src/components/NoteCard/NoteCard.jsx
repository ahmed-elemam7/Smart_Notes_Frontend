import { Card, Badge, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { formatDate, truncate } from "../../utils/helpers.js";
import "./NoteCard.css";

export const NoteCard = ({ note, onDelete, onTogglePin, onToggleArchive }) => (
  <Card className={`snw-card h-100 snw-note-card ${note.isPinned ? "snw-note-pinned" : ""}`}>
    <Card.Body className="d-flex flex-column">
      <div className="d-flex justify-content-between align-items-start mb-2">
        <Badge bg="" className="snw-badge">{note.category || "General"}</Badge>
        <small className="snw-muted">{formatDate(note.updatedAt || note.createdAt)}</small>
      </div>
      {Array.isArray(note.tags) && note.tags.length > 0 && (
        <div className="d-flex flex-wrap gap-1 mb-2">
          {note.tags.map((tag, idx) => (
            <Badge key={idx} bg="secondary" className="snw-tag">{tag}</Badge>
          ))}
        </div>
      )}
      <div className="d-flex align-items-start gap-2 mb-2">
        <Card.Title className="snw-note-title flex-grow-1 mb-0">{note.title}</Card.Title>
        <Button
          type="button"
          variant={note.isPinned ? "warning" : "outline-warning"}
          size="sm"
          className="snw-pin-btn p-1"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onTogglePin?.(note.id, !note.isPinned);
          }}
          title={note.isPinned ? "Unpin note" : "Pin note"}
          aria-label={note.isPinned ? "Unpin note" : "Pin note"}
        >
          <i className={`bi ${note.isPinned ? "bi-pin-fill" : "bi-pin"}`} />
        </Button>
      </div>
      <Card.Text className="snw-muted flex-grow-1">{truncate(note.content, 160)}</Card.Text>
      <div className="d-flex gap-2 mt-3">
        <Button as={Link} to={`/notes/${note.id}`} size="sm" variant="outline-primary">
          <i className="bi bi-eye me-1" />View
        </Button>
        <Button as={Link} to={`/notes/${note.id}/edit`} size="sm" variant="outline-secondary">
          <i className="bi bi-pencil me-1" />Edit
        </Button>
        <Button
          size="sm"
          variant={note.status === "archived" ? "outline-success" : "outline-warning"}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleArchive?.(note.id, note.status === "archived" ? "active" : "archived");
          }}
          title={note.status === "archived" ? "Restore note" : "Archive note"}
        >
          <i className={`bi ${note.status === "archived" ? "bi-archive-fill" : "bi-archive"} me-1`} />
          {note.status === "archived" ? "Restore" : "Archive"}
        </Button>
        <Button size="sm" variant="outline-danger" className="ms-auto" onClick={() => onDelete(note)}>
          <i className="bi bi-trash" />
        </Button>
      </div>
    </Card.Body>
  </Card>
);
