import { Navbar as RBNavbar, Nav, Container, Button, Dropdown, Image } from "react-bootstrap";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { useTheme } from "../../themes/ThemeProvider.jsx";
import { getProfileImageUrl } from "../../utils/helpers.js";
import "./Navbar.css";

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();

  return (
    <RBNavbar expand="lg" className="snw-navbar shadow-sm sticky-top">
      <Container fluid="lg">
        <RBNavbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2 fw-bold">
          <span className="snw-logo"><i className="bi bi-journal-richtext" /></span>
          Smart Notes
        </RBNavbar.Brand>
        <RBNavbar.Toggle aria-controls="snw-nav" />
        <RBNavbar.Collapse id="snw-nav">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/dashboard">Dashboard</Nav.Link>
            <Nav.Link as={NavLink} to="/notes">Notes</Nav.Link>
          </Nav>
          <div className="d-flex align-items-center gap-2">
            <Button variant="link" onClick={toggle} className="snw-icon-btn" aria-label="Toggle theme">
              <i className={`bi ${theme === "dark" ? "bi-sun" : "bi-moon-stars"}`} />
            </Button>
            <Button variant="primary" size="sm" onClick={() => navigate("/notes/new")}>
              <i className="bi bi-plus-lg me-1" />New Note
            </Button>
            <Dropdown align="end">
              <Dropdown.Toggle as="button" className="snw-user-toggle" id="user-menu">
                {user?.profileImage ? (
                  <Image src={getProfileImageUrl(user.profileImage)} roundedCircle width={32} height={32} alt="" />
                ) : (
                  <span className="snw-avatar-fallback">
                    {(user?.name || user?.email || "U").charAt(0).toUpperCase()}
                  </span>
                )}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Header>{user?.name || user?.email}</Dropdown.Header>
                <Dropdown.Item as={Link} to="/profile"><i className="bi bi-person me-2" />Profile</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={logout}><i className="bi bi-box-arrow-right me-2" />Logout</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </RBNavbar.Collapse>
      </Container>
    </RBNavbar>
  );
};
