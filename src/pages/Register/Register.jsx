import { useState } from "react";
import { Form, Button, Alert, Spinner } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { registerRequest } from "../../api/authApi.js";
import { setCredentials } from "../../store/authSlice.js";
import { pushToast } from "../../store/toastSlice.js";
import "./Register.css";

const schema = yup.object({
  name: yup.string().min(2, "Min 2 characters").required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Min 6 characters").required("Password is required"),
  confirm: yup.string().oneOf([yup.ref("password")], "Passwords must match").required("Confirm your password"),
});

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState(null);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const mutation = useMutation({
    mutationFn: registerRequest,
    onSuccess: (data) => {
      const token = data.token || data.accessToken;
      const user = data.user || {
        name: data.name,
        email: data.email,
        profileImage: data.profileImage,
      };
      dispatch(setCredentials({ token, user }));
      dispatch(pushToast({ variant: "success", title: "Account created", message: "Welcome!" }));
      navigate("/dashboard", { replace: true });
    },
    onError: (err) => setServerError(err?.response?.data?.message || err.message || "Registration failed"),
  });

  return (
    <div>
      <h3 className="mb-1">Create your account</h3>
      <p className="snw-muted mb-4">Start organizing your thoughts in seconds.</p>

      {serverError && <Alert variant="danger" onClose={() => setServerError(null)} dismissible>{serverError}</Alert>}

      <Form onSubmit={handleSubmit((d) => { setServerError(null); mutation.mutate({ name: d.name, email: d.email, password: d.password }); })} noValidate>
        <Form.Group className="mb-3">
          <Form.Label>Full name</Form.Label>
          <Form.Control isInvalid={!!errors.name} {...register("name")} />
          <Form.Control.Feedback type="invalid">{errors.name?.message}</Form.Control.Feedback>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control type="email" isInvalid={!!errors.email} {...register("email")} />
          <Form.Control.Feedback type="invalid">{errors.email?.message}</Form.Control.Feedback>
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Password</Form.Label>
          <Form.Control type="password" isInvalid={!!errors.password} {...register("password")} />
          <Form.Control.Feedback type="invalid">{errors.password?.message}</Form.Control.Feedback>
        </Form.Group>
        <Form.Group className="mb-4">
          <Form.Label>Confirm password</Form.Label>
          <Form.Control type="password" isInvalid={!!errors.confirm} {...register("confirm")} />
          <Form.Control.Feedback type="invalid">{errors.confirm?.message}</Form.Control.Feedback>
        </Form.Group>

        <Button type="submit" className="w-100" disabled={mutation.isPending}>
          {mutation.isPending && <Spinner size="sm" animation="border" className="me-2" />}
          Create account
        </Button>
      </Form>

      <p className="text-center mt-4 snw-muted">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </div>
  );
}
