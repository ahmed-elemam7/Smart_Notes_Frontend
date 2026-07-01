import { Outlet } from "react-router-dom";
import { Container } from "react-bootstrap";
import { Navbar } from "../../components/Navbar/Navbar.jsx";
import "./MainLayout.css";

export default function MainLayout() {
  return (
    <div className="snw-main-layout">
      <Navbar />
      <Container fluid="lg" className="py-4">
        <Outlet />
      </Container>
    </div>
  );
}
