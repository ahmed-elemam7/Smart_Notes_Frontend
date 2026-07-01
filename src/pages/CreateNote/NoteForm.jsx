import { useEffect } from "react";
import { Form, Button, Spinner, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { NOTE_CATEGORIES } from "../../utils/constants.js";

const schema = yup.object({
  title: yup.string().trim().min(3, "Min 3 characters").max(100, "Max 100 characters").required("Title is required"),
  category: yup.string().oneOf(NOTE_CATEGORIES, "Category is required").required("Category is required"),
  content: yup.string().trim().min(5, "Min 5 characters").required("Content is required"),
});

export default function NoteForm({ initial, submitting, onSubmit, onCancel, submitLabel = "Save" }) {
  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: initial?.title || "",
      category: initial?.category || NOTE_CATEGORIES[0],
      content: initial?.content || "",
      isPinned: initial?.isPinned ?? false,
      tags: Array.isArray(initial?.tags) ? initial.tags.join(", ") : "",
    },
  });

  useEffect(() => {
    reset({
      title: initial?.title || "",
      category: initial?.category || NOTE_CATEGORIES[0],
      content: initial?.content || "",
      isPinned: initial?.isPinned ?? false,
      tags: Array.isArray(initial?.tags) ? initial.tags.join(", ") : "",
    });
  }, [initial, reset]);

  const handleFormSubmit = (data) => {
    const tagsString = data.tags || "";
    const tags = tagsString
      .split(/[,;]/) // split by comma or semicolon
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    onSubmit({
      ...data,
      tags,
    });
  };

  return (
    <Form onSubmit={handleSubmit(handleFormSubmit)} noValidate>
      <Row className="g-3">
        <Col md={8}>
          <Form.Group>
            <Form.Label>Title</Form.Label>
            <Form.Control isInvalid={!!errors.title} {...register("title")} placeholder="A great title…" />
            <Form.Control.Feedback type="invalid">{errors.title?.message}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group>
            <Form.Label>Category</Form.Label>
            <Form.Select isInvalid={!!errors.category} {...register("category")}>
              {NOTE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </Form.Select>
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group>
            <Form.Check type="checkbox" label="Pin this note" {...register("isPinned")} />
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group>
            <Form.Label>Tags</Form.Label>
            <Form.Control
              {...register("tags")}
              placeholder="e.g. work, urgent, review"
            />
            <Form.Text className="text-muted">
              Separate tags with commas or semicolons.
            </Form.Text>
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group>
            <Form.Label>Content</Form.Label>
            <Form.Control as="textarea" rows={10} isInvalid={!!errors.content} {...register("content")} placeholder="Write your note…" />
            <Form.Control.Feedback type="invalid">{errors.content?.message}</Form.Control.Feedback>
          </Form.Group>
        </Col>
      </Row>
      <div className="d-flex gap-2 justify-content-end mt-4">
        <Button variant="secondary" type="button" onClick={onCancel} disabled={submitting}>Cancel</Button>
        <Button variant="primary" type="submit" disabled={submitting}>
          {submitting && <Spinner size="sm" animation="border" className="me-2" />}
          {submitLabel}
        </Button>
      </div>
    </Form>
  );
}
