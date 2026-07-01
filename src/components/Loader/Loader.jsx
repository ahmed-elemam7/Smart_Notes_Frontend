import { Spinner } from "react-bootstrap";
import "./Loader.css";

export const Loader = ({ label = "Loading…", center = true, size }) => (
  <div className={center ? "snw-loader" : ""}>
    <Spinner animation="border" size={size} role="status" />
    {label && <span className="ms-2 snw-muted">{label}</span>}
  </div>
);
