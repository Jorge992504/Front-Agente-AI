import "./NewChatModal.css";

export default function NewChatModal({ tipos, onSelecionar, onClose }) {
  return (
    <div className="new-chat-modal-overlay" onClick={onClose}>
      <div className="new-chat-modal" onClick={(e) => e.stopPropagation()}>
        <h3>Qual IA você quer usar?</h3>
        <p>Escolha o tipo de IA para essa nova conversa</p>

        <div className="new-chat-modal-list">
          {tipos.map((tipo) => (
            <button key={tipo.id} className="new-chat-modal-item" onClick={() => onSelecionar(tipo)}>
              <span className="new-chat-modal-icon">{tipo.icone || "🤖"}</span>
              <span>{tipo.nome}</span>
            </button>
          ))}
        </div>

        <button className="new-chat-modal-cancel" onClick={onClose}>
          Cancelar
        </button>
      </div>
    </div>
  );
}
