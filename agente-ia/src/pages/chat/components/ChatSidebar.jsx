import { formatarDataChat } from "../../../helpers/FormatHelper";
import "./ChatSidebar.css";

function agruparPorTipo(chats) {
  const grupos = new Map();
  chats.forEach((chat) => {
    const chave = chat.idTipoIA;
    if (!grupos.has(chave)) {
      grupos.set(chave, {
        idTipoIA: chave,
        nomeTipoIA: chat.nomeTipoIA,
        chats: [],
      });
    }
    grupos.get(chave).chats.push(chat);
  });
  return Array.from(grupos.values());
}

export default function ChatSidebar({
  chats,
  chatAtivo,
  onSelecionarChat,
  onNovoChat,
  onEscolherTipoIA,
  mostrarSeletorTipo,
  onAbrirPlanos,
  usuario,
  onLogout,
  aberta,
  onFechar,
}) {
  const grupos = agruparPorTipo(chats);

  return (
    <>
      {/* Fundo escuro atrás do drawer no mobile — clicar nele fecha o menu */}
      {aberta && <div className="chat-sidebar-overlay" onClick={onFechar} />}

      <aside className={`chat-sidebar ${aberta ? "chat-sidebar-aberta" : ""}`}>
        <div className="chat-sidebar-header">
          <div className="new-chat-wrapper">
            <button className="new-chat-btn" onClick={onNovoChat}>
              <span className="new-chat-icon">+</span>
              Novo chat
            </button>
            {mostrarSeletorTipo && (
              <button
                className="new-chat-select-btn"
                title="Escolher tipo de IA"
                onClick={onEscolherTipoIA}
              >
                ▾
              </button>
            )}
          </div>
          <button
            className="chat-sidebar-close"
            onClick={onFechar}
            title="Fechar menu"
          >
            ✕
          </button>
        </div>

        <div className="chat-sidebar-list">
          {chats.length === 0 && (
            <p className="chat-sidebar-empty">Nenhuma conversa ainda</p>
          )}

          {grupos.map((grupo) => (
            <div key={grupo.idTipoIA} className="chat-sidebar-group">
              <div className="chat-sidebar-group-title">{grupo.nomeTipoIA}</div>
              {grupo.chats.map((chat) => (
                <button
                  key={chat.id}
                  className={`chat-sidebar-item ${
                    chatAtivo?.id === chat.id ? "chat-sidebar-item-active" : ""
                  }`}
                  onClick={() => onSelecionarChat(chat)}
                >
                  <div className="chat-sidebar-item-title">
                    {chat.titulo || grupo.nomeTipoIA}
                  </div>
                  <div className="chat-sidebar-item-meta">
                    {formatarDataChat(chat.atualizadoEm)}
                  </div>
                </button>
              ))}
            </div>
          ))}
        </div>

        <div className="chat-sidebar-footer">
          <div className="chat-sidebar-user">
            <div className="chat-sidebar-avatar">
              {usuario?.nome?.[0]?.toUpperCase() || "U"}
            </div>
            <div className="chat-sidebar-user-info">
              <span className="chat-sidebar-user-name">{usuario?.nome}</span>
              <button
                className="chat-sidebar-user-plan"
                onClick={onAbrirPlanos}
                title="Ver planos"
              >
                Plano {usuario?.nomePlano || "Free"} · upgrade
              </button>
            </div>
          </div>
          <button
            className="chat-sidebar-logout"
            onClick={onLogout}
            title="Sair"
          >
            ⎋
          </button>
        </div>
      </aside>
    </>
  );
}
