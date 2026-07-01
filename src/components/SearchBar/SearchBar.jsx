import { Form, InputGroup } from "react-bootstrap";
import "./SearchBar.css";

export const SearchBar = ({ value, onChange, placeholder = "Search notes…" }) => (
  <InputGroup className="snw-searchbar">
    <InputGroup.Text><i className="bi bi-search" /></InputGroup.Text>
    <Form.Control
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
    {value && (
      <InputGroup.Text
        as="button"
        type="button"
        onClick={() => onChange("")}
        className="snw-clear"
        aria-label="Clear search"
      >
        <i className="bi bi-x-lg" />
      </InputGroup.Text>
    )}
  </InputGroup>
);
