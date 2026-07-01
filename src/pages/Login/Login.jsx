import { useState } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { loginRequest } from "../../api/authApi.js";
import { setCredentials } from "../../store/authSlice.js";
import { pushToast } from "../../store/toastSlice.js";
import "./Login.css";

const schema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Min 6 characters").required("Password is required"),
});

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState(null);
  const from = location.state?.from?.pathname || "/dashboard";

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const mutation = useMutation({
    mutationFn: loginRequest,
    onSuccess: (data) => {
      const token = data.token || data.accessToken;
      const user = data.user || {
        name: data.name,
        email: data.email,
        profileImage: data.profileImage,
      };
      dispatch(setCredentials({ token, user }));
      dispatch(pushToast({ variant: "success", title: "Welcome back", message: user.name || user.email }));
      navigate(from, { replace: true });
    },
    onError: (err) => {
      setServerError(err?.response?.data?.message || err.message || "Login failed");
    },
  });

  return (
    <div className="snw-login">
      <h3 className="mb-1">Welcome back</h3>
      <p className="snw-muted mb-4">Sign in to continue to your workspace.</p>

      {serverError && <Alert variant="danger" onClose={() => setServerError(null)} dismissible>{serverError}</Alert>}

      <Form onSubmit={handleSubmit((d) => { setServerError(null); mutation.mutate(d); })} noValidate>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" placeholder="you@example.com" isInvalid={!!errors.email} {...register("email")} />
          <Form.Control.Feedback type="invalid">{errors.email?.message}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" placeholder="••••••••" isInvalid={!!errors.password} {...register("password")} />
          <Form.Control.Feedback type="invalid">{errors.password?.message}</Form.Control.Feedback>
        </Form.Group>

        <Button type="submit" className="w-100" disabled={mutation.isPending}>
          {mutation.isPending && <Spinner size="sm" animation="border" className="me-2" />}
          Sign in
        </Button>
      </Form>

      <p className="text-center mt-4 snw-muted">
        Don't have an account? <Link to="/register">Create one</Link>
      </p>
    </div>
  );
}
