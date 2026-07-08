import "../components/css/InputComponent.css";

export default function InputComponent({
  label,
  type = "text",
  value,
  onChange,
  placeholder = "",
  required = false,
  name,
  error,
}) {
  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}
      <input
        className={`input-field ${error ? "input-error" : ""}`}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
      />
      {error && <span className="input-error-text">{error}</span>}
    </div>
  );
}
