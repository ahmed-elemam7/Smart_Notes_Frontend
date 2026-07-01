import { Outlet, Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import { useTheme } from "../../themes/ThemeProvider.jsx";
import "./AuthLayout.css";

export default function AuthLayout() {
  const { theme, toggle } = useTheme();
  return (
    <div className="snw-auth-layout">
      <header className="snw-auth-header">
        <Link to="/" className="snw-auth-brand">
          <span className="snw-logo"><i className="bi bi-journal-richtext" /></span>
          Smart Notes
        </Link>
        <button className="btn btn-link snw-icon-btn" onClick={toggle} aria-label="Toggle theme">
          <i className={`bi ${theme === "dark" ? "bi-sun" : "bi-moon-stars"}`} />
        </button>
      </header>
      <Container className="d-flex align-items-center justify-content-center snw-auth-main">
        <div className="snw-auth-card snw-card p-4 p-md-5">
          <Outlet />
        </div>
      </Container>
    </div>
  );
}
