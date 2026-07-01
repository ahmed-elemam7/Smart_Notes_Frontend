import { useEffect, useState, useRef } from "react";
import { Card, Row, Col, Form, Button, Alert, Badge } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { useAuth } from "../../hooks/useAuth.js";
import { updateProfileRequest } from "../../api/authApi.js";
import { updateUser } from "../../store/authSlice.js";
import { getProfileImageUrl } from "../../utils/helpers.js";
import { pushToast } from "../../store/toastSlice.js";
import "./Profile.css";

export default function Profile() {
  const { user } = useAuth();
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: "", email: "", password: "", profileImage: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [imageError, setImageError] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        email: user.email || "",
        password: "",
        profileImage: user.profileImage || "",
      });
      setImageError(false);
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const payload = new FormData();
      payload.append("name", form.name);
      payload.append("email", form.email);
      if (form.password) payload.append("password", form.password);

      const profileImageValue = form.profileImage || "";
      if (profileImageValue.startsWith("data:image/")) {
        const response = await fetch(profileImageValue);
        const blob = await response.blob();
        const file = new File([blob], "profile-image", { type: blob.type || "image/png" });
        payload.append("profileImage", file);
      } else if (profileImageValue) {
        payload.append("profileImage", profileImageValue);
      }

      const updatedUser = await updateProfileRequest(payload);
      dispatch(updateUser(updatedUser));
      dispatch(pushToast({ variant: "success", title: "Profile updated", message: "Your profile has been updated." }));
      setForm((prev) => ({ ...prev, password: "" }));
      setIsEditing(false);
    } catch (err) {
      setError(err?.response?.data?.message || "Could not update profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setForm({
      name: user?.name || "",
      email: user?.email || "",
      password: "",
      profileImage: user?.profileImage || "",
    });
    setError("");
    setIsEditing(false);
  };

  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const handleAvatarClick = () => {
    if (isEditing) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please choose a valid image file.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      setForm((prev) => ({ ...prev, profileImage: dataUrl || "" }));
      setImageError(false);
      setError("");
    };
    reader.onerror = () => {
      setError("Could not read the selected image.");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="snw-profile">
      <Row className="justify-content-center">
        <Col lg={8} xl={7}>
          {/* Profile Card */}
          <Card className="snw-profile-card border-0 shadow-sm mb-4">
            <Card.Body className="p-4 p-md-5">
              {/* Header Section */}
              <div className="snw-profile-hero text-center mb-4">
                <input
                  type="file"
                  ref={fileInputRef}
                  accept="image/*"
                  hidden
                  onChange={handleFileChange}
                />
                <div 
                  className="snw-profile-avatar-wrapper mx-auto mb-3"
                  onClick={handleAvatarClick}
                  style={{ cursor: isEditing ? "pointer" : "default" }}
                >
                  {!form.profileImage || imageError ? (
                    <div className="snw-profile-avatar-fallback">
                      {getInitials(user?.name)}
                    </div>
                  ) : (
                    <img 
                      src={getProfileImageUrl(form.profileImage)} 
                      alt="Profile" 
                      className="snw-profile-avatar"
                      onError={() => setImageError(true)}
                    />
                  )}
                  {isEditing && (
                    <div className="snw-profile-avatar-overlay">
                      <i className="bi bi-camera-fill" />
                    </div>
                  )}
                </div>

                <div className="snw-profile-hero-content">
                  <h4 className="mb-2">{user?.name || "User"}</h4>
                  <p className="text-muted mb-0 snw-profile-email">{user?.email || "No email"}</p>
                </div>
              </div>

              {/* Info Display / Edit Form */}
              {!isEditing ? (
                <div className="snw-profile-view">
                  <div className="snw-profile-stat-grid mb-4">
                    <div className="snw-profile-field">
                      <div className="snw-profile-field-icon">
                        <i className="bi bi-person-badge" />
                      </div>
                      <small className="text-muted text-uppercase fw-bold d-block mb-1">
                        Full Name
                      </small>
                      <span className="fs-6">{user?.name || "-"}</span>
                    </div>
                    <div className="snw-profile-field">
                      <div className="snw-profile-field-icon">
                        <i className="bi bi-envelope-at" />
                      </div>
                      <small className="text-muted text-uppercase fw-bold d-block mb-1">
                        Email Address
                      </small>
                      <span className="fs-6">{user?.email || "-"}</span>
                    </div>
                    <div className="snw-profile-field">
                      <div className="snw-profile-field-icon">
                        <i className="bi bi-calendar2-week" />
                      </div>
                      <small className="text-muted text-uppercase fw-bold d-block mb-1">
                        Member Since
                      </small>
                      <span className="fs-6">
                        {new Date().toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                    <div className="snw-profile-field">
                      <div className="snw-profile-field-icon">
                        <i className="bi bi-image" />
                      </div>
                      <small className="text-muted text-uppercase fw-bold d-block mb-1">
                        Profile Image
                      </small>
                      <span className="fs-6">
                        {user?.profileImage && user.profileImage.trim() ? "Uploaded" : "Not uploaded yet"}
                      </span>
                    </div>
                  </div>

                  <div className="text-center">
                    <Button 
                      variant="primary" 
                      onClick={() => setIsEditing(true)}
                      className="snw-profile-edit-btn"
                    >
                      <i className="bi bi-pencil-square me-2" />
                      Edit Profile
                    </Button>
                  </div>
                </div>
              ) : (
                <Form onSubmit={handleSubmit} className="snw-profile-form">
                  {error && <Alert variant="danger" className="mb-4">{error}</Alert>}

                  <div className="snw-profile-form-section mb-3">
                    <h6 className="fw-bold mb-3">
                      <i className="bi bi-person-circle me-2" />
                      Personal information
                    </h6>
                  </div>
                  
                  <Row className="g-3">
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label className="fw-semibold">
                          <i className="bi bi-person me-2" />
                          Full Name
                        </Form.Label>
                        <Form.Control 
                          value={form.name} 
                          onChange={(e) => setForm({ ...form, name: e.target.value })} 
                          placeholder="Your name"
                          className="snw-profile-input"
                        />
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label className="fw-semibold">
                          <i className="bi bi-envelope me-2" />
                          Email Address
                        </Form.Label>
                        <Form.Control 
                          type="email" 
                          value={form.email} 
                          onChange={(e) => setForm({ ...form, email: e.target.value })} 
                          placeholder="your@email.com"
                          className="snw-profile-input"
                        />
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label className="fw-semibold">
                          <i className="bi bi-image me-2" />
                          Profile Image
                        </Form.Label>
                        <Form.Control 
                          type="text" 
                          value={form.profileImage} 
                          onChange={(e) => setForm({ ...form, profileImage: e.target.value })} 
                          placeholder="Paste an image URL or choose a file below"
                          className="snw-profile-input"
                        />
                        <div className="d-flex flex-wrap gap-2 mt-2">
                          <Button
                            type="button"
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            <i className="bi bi-upload me-2" />
                            Choose Image
                          </Button>
                          <span className="text-muted small align-self-center">
                            PNG, JPG, or WEBP images are supported.
                          </span>
                        </div>
                      </Form.Group>
                    </Col>
                    <Col xs={12}>
                      <Form.Group>
                        <Form.Label className="fw-semibold">
                          <i className="bi bi-lock me-2" />
                          New Password
                          <span className="text-muted fw-normal ms-1">(optional)</span>
                        </Form.Label>
                        <Form.Control 
                          type="password" 
                          value={form.password} 
                          onChange={(e) => setForm({ ...form, password: e.target.value })} 
                          placeholder="Leave blank to keep current password"
                          className="snw-profile-input"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <div className="d-flex gap-3 justify-content-center mt-4 pt-3 border-top">
                    <Button 
                      variant="outline-secondary" 
                      onClick={handleCancel}
                      disabled={loading}
                      className="snw-profile-btn"
                    >
                      <i className="bi bi-x-lg me-2" />
                      Cancel
                    </Button>
                    <Button 
                      type="submit" 
                      disabled={loading}
                      className="snw-profile-btn"
                    >
                      {loading ? (
                        <>
                          <i className="bi bi-arrow-repeat spin me-2" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-check-lg me-2" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </div>
                </Form>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
