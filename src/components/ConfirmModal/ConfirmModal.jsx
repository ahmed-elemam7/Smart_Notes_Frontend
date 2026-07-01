import { Modal, Button, Spinner } from "react-bootstrap";

export const ConfirmModal = ({
  show, title = "Confirm", message, confirmLabel = "Confirm",
  variant = "danger", loading = false, onCancel, onConfirm,
}) => (
  <Modal show={show} onHide={onCancel} centered>
    <Modal.Header closeButton>
      <Modal.Title>{title}</Modal.Title>
    </Modal.Header>
    <Modal.Body>{message}</Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={onCancel} disabled={loading}>Cancel</Button>
      <Button variant={variant} onClick={onConfirm} disabled={loading}>
        {loading && <Spinner size="sm" animation="border" className="me-2" />}
        {confirmLabel}
      </Button>
    </Modal.Footer>
  </Modal>
);
