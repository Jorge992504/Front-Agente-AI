import "./css/ErrorBanner.css";

export default function ErrorBanner({ message, code, onClose }) {
  return (
    <div className="error-overlay">
      <div className="error-modal">
        <div className="error-icon">!</div>
        <h3>Ops, algo deu errado</h3>
        <p>{message}</p>
        {code ? <span className="error-code">Código: {code}</span> : null}
        <button className="error-close-btn" onClick={onClose}>
          Fechar
        </button>
      </div>
    </div>
  );
}
