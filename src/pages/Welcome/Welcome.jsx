import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTheme } from "../../themes/ThemeProvider.jsx";
import "./Welcome.css";

export default function Welcome() {
  const { theme, toggle } = useTheme();
  const { user } = useSelector((state) => state.auth);

  return (
    <div className={`snw-welcome-root ${theme}`}>
      {/* Dynamic Animated Gradient Background blobs for a premium look */}
      <div className="bg-gradient-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      {/* Premium minimal Header */}
      <header className="snw-landing-header">
        <div className="header-container">
          <Link to="/" className="landing-brand">
            <div className="brand-logo-wrapper">
              <i className="bi bi-journal-richtext" />
            </div>
            <span className="brand-text-glowing">Smart Notes</span>
          </Link>

          <div className="header-actions">
            <button
              className="theme-toggle-btn"
              onClick={toggle}
              aria-label="Toggle theme"
            >
              <i className={`bi ${theme === "dark" ? "bi-sun-fill" : "bi-moon-stars-fill"}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Minimal Hero / Action Section */}
      <section className="snw-landing-hero d-flex align-items-center justify-content-center flex-grow-1">
        <div className="hero-container">
          <div className="badge-wrapper">
            <span className="landing-badge">
              <i className="bi bi-stars"></i> Smart Productivity
            </span>
          </div>

          <h1 className="hero-title">
            Organize Your Ideas. <br />
            <span className="text-gradient">Smart Notes.</span>
          </h1>

          <p className="hero-subtitle">
            Create notes, track ideas, and keep everything organized in one beautiful, lightning-fast workspace.
          </p>

          <div className="hero-actions">
            {user ? (
              <Link to="/dashboard" className="btn-wild btn-wild-primary">
                Go to Dashboard <i className="bi bi-arrow-right" />
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn-wild btn-wild-primary">
                  Get Started <i className="bi bi-rocket-takeoff-fill" />
                </Link>
                <Link to="/login" className="btn-wild btn-wild-secondary">
                  Sign In <i className="bi bi-box-arrow-in-right" />
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Clean Footer */}
      <footer className="snw-landing-footer">
        <div className="footer-container d-flex justify-content-center align-items-center">
          <p className="copyright">© 2026 Smart Notes. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}