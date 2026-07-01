import { useDispatch, useSelector } from "react-redux";
import { ToastContainer as RBToastContainer, Toast } from "react-bootstrap";
import { removeToast } from "../../store/toastSlice.js";

export const ToastContainer = () => {
  const items = useSelector((s) => s.toast.items);
  const dispatch = useDispatch();
  return (
    <RBToastContainer position="top-end" className="p-3" style={{ zIndex: 1080 }}>
      {items.map((t) => (
        <Toast
          key={t.id}
          bg={t.variant}
          onClose={() => dispatch(removeToast(t.id))}
          show
          delay={3500}
          autohide
        >
          {t.title && (
            <Toast.Header closeButton>
              <strong className="me-auto">{t.title}</strong>
            </Toast.Header>
          )}
          <Toast.Body className={t.variant === "light" ? "" : "text-white"}>
            {t.message}
          </Toast.Body>
        </Toast>
      ))}
    </RBToastContainer>
  );
};
