import "./css/ButtonComponent.css";

export default function ButtonComponent({
  children,
  onClick,
  type = "button",
  variant = "primary", // primary | secondary | ghost
  loading = false,
  disabled = false,
  fullWidth = false,
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} ${fullWidth ? "btn-full" : ""}`}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? <span className="btn-spinner" /> : children}
    </button>
  );
}
