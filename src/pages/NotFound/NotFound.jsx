import { Link } from "react-router-dom";
import { Button, Container } from "react-bootstrap";

export default function NotFound() {
  return (
    <Container className="d-flex flex-column align-items-center justify-content-center text-center" style={{ minHeight: "100vh" }}>
      <h1 className="display-1 fw-bold">404</h1>
      <h4 className="mb-2">Page not found</h4>
      <p className="snw-muted mb-4">The page you're looking for doesn't exist.</p>
      <Button as={Link} to="/" variant="primary">Go home</Button>
    </Container>
  );
}
