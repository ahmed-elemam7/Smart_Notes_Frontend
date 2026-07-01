import { Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { NOTE_CATEGORIES } from "../../utils/constants.js";
import { setCategory, setStatus, resetFilters } from "../../store/notesSlice.js";
import { selectNotesFilters } from "../../store/notesSelectors.js";
import "./Sidebar.css";

export const Sidebar = () => {
  const dispatch = useDispatch();
  const filters = useSelector(selectNotesFilters);

  return (
    <aside className="snw-sidebar snw-surface p-3">
      <h6 className="text-uppercase snw-muted small mb-3">Filters</h6>

      <div className="mb-3">
        <Form.Label className="small">Category</Form.Label>
        <Form.Select
          value={filters.category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
        >
          <option value="all">All categories</option>
          {NOTE_CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </Form.Select>
      </div>

      <div className="mb-3">
        <Form.Label className="small">Status</Form.Label>
        <Form.Select value={filters.status} onChange={(e) => dispatch(setStatus(e.target.value))}>
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="archived">Archived</option>
        </Form.Select>
      </div>


      <button className="btn btn-link p-0 small" onClick={() => dispatch(resetFilters())}>
        <i className="bi bi-arrow-counterclockwise me-1" />Reset filters
      </button>
    </aside>
  );
};
