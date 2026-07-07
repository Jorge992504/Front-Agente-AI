import { formatarHora } from "../../../helpers/FormatHelper";
import "./ChatMessage.css";

export default function ChatMessage({ mensagem }) {
  const isUsuario = mensagem.remetente === "USUARIO";

  return (
    <div
      className={`chat-message ${isUsuario ? "chat-message-usuario" : "chat-message-ia"}`}
    >
      <div className="chat-message-bubble">
        {mensagem.foto && (
          <img
            src={mensagem.foto}
            alt="Foto enviada"
            className="chat-message-foto"
          />
        )}
        {mensagem.arquivo && (
          <a
            href={mensagem.arquivo}
            target="_blank"
            rel="noreferrer"
            className="chat-message-arquivo"
          >
            📎 Arquivo anexado
          </a>
        )}
        {mensagem.audio && (
          <audio controls src={mensagem.audio} className="chat-message-audio" />
        )}
        {mensagem.texto && <p>{mensagem.texto}</p>}
        <span className="chat-message-hora">
          {formatarHora(mensagem.criadoEm)}
        </span>
      </div>
    </div>
  );
}
