import "./css/LoadingSpinner.css";

export default function LoadingSpinner({
  fullPage = false,
  label = "Carregando...",
}) {
  return (
    <div className={fullPage ? "spinner-fullpage" : "spinner-inline"}>
      <div className="spinner-circle" />
      {label && <span className="spinner-label">{label}</span>}
    </div>
  );
}
