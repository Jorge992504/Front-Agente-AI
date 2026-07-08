import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ChatSidebar from "./components/ChatSidebar";
import ChatMessage from "./components/ChatMessage";
import ChatInput from "./components/ChatInput";
import NewChatModal from "./components/NewChatModal";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import { buscarChats, buscarMensagens, criarChat } from "./ChatRepository";
import {
  conectarWebSocket,
  enviarMensagemSocket,
  desconectarWebSocket,
} from "../../services/AxiosSocket.js";
import { arquivoParaBase64 } from "../../helpers/FormatHelper.js";
import { useAuth } from "../../contexts/AuthContext";
import { useErro } from "../../contexts/ErrorContext";
import "./chat.css";
import ChatTypingIndicator from "./components/ChattypingIndicator.jsx";

export function Chat() {
  const [chats, setChats] = useState([]);
  const [chatAtivo, setChatAtivo] = useState(null);
  const [mensagens, setMensagens] = useState([]);
  const [carregandoChats, setCarregandoChats] = useState(true);
  const [carregandoMensagens, setCarregandoMensagens] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [conectado, setConectado] = useState(false);
  const [modalNovoChatAberto, setModalNovoChatAberto] = useState(false);
  const [sidebarAberta, setSidebarAberta] = useState(false); // controla o drawer no mobile

  const { usuario, logout } = useAuth();
  const { mostrarErro } = useErro();
  const mensagensFimRef = useRef(null);
  const navigate = useNavigate();

  // Carrega a lista de chats ao entrar
  useEffect(() => {
    async function carregar() {
      try {
        const data = await buscarChats();
        setChats(data);
        if (data.length) {
          selecionarChat(data[0]);
        }
      } catch (err) {
        mostrarErro(err);
      } finally {
        setCarregandoChats(false);
      }
    }
    carregar();
  }, []);

  // Conecta o WebSocket sempre que o chat ativo muda
  useEffect(() => {
    if (!chatAtivo) return;

    conectarWebSocket({
      idConversa: chatAtivo.id,
      onOpen: () => setConectado(true),
      onClose: () => setConectado(false),
      onError: () =>
        mostrarErro({
          message: "Conexão em tempo real perdida. Tentando reconectar...",
          code: 0,
        }),
      onMessage: (body) => {
        if (body.type === "error") {
          mostrarErro(body);
          return;
        }
        setMensagens((prev) => [...prev, body]);
        setEnviando(false);
      },
    });

    return () => desconectarWebSocket();
  }, [chatAtivo?.id]);

  useEffect(() => {
    mensagensFimRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mensagens, enviando]);

  async function selecionarChat(chat) {
    setChatAtivo(chat);
    setCarregandoMensagens(true);
    setSidebarAberta(false); // fecha o drawer no mobile ao escolher um chat
    try {
      const data = await buscarMensagens(chat.id);
      setMensagens(data);
    } catch (err) {
      mostrarErro(err);
    } finally {
      setCarregandoMensagens(false);
    }
  }

  // Regra: com chat ativo, o novo chat nasce no mesmo tipo de IA do chat aberto.
  // Sem chat ativo, se o usuário tem mais de 1 tipo de IA liberado, pergunta qual usar.
  function handleNovoChat() {
    if (chatAtivo) {
      criarNovoChatComTipo(chatAtivo.idTipoIA);
      return;
    }

    const tipos = usuario?.tiposIA || [];
    if (tipos.length <= 1) {
      criarNovoChatComTipo(tipos[0]?.id);
      return;
    }

    setModalNovoChatAberto(true);
  }

  async function criarNovoChatComTipo(idTipoIA) {
    try {
      const novoChat = await criarChat(idTipoIA);
      setChats((prev) => [novoChat, ...prev]);
      setMensagens([]);
      setChatAtivo(novoChat);
      setSidebarAberta(false); // fecha o drawer no mobile ao criar um chat
    } catch (err) {
      mostrarErro(err);
    } finally {
      setModalNovoChatAberto(false);
    }
  }

  async function handleEnviarMensagem({ texto, foto, arquivo, audio }) {
    if (!chatAtivo) return;
    setEnviando(true);

    try {
      const fotoBase64 = foto ? await arquivoParaBase64(foto) : null;
      const arquivoBase64 = arquivo ? await arquivoParaBase64(arquivo) : null;
      const audioBase64 = audio ? await arquivoParaBase64(audio) : null;

      setMensagens((prev) => [
        ...prev,
        {
          id: `temp-${Date.now()}`,
          remetente: "USUARIO",
          texto,
          foto: fotoBase64,
          arquivo: arquivoBase64,
          audio: audioBase64,
          criadoEm: new Date().toISOString(),
        },
      ]);

      const enviado = enviarMensagemSocket({
        idConversa: chatAtivo.id,
        message: texto,
        foto: fotoBase64,
        arquivo: arquivoBase64,
        audio: audioBase64,
      });

      if (!enviado) {
        mostrarErro({
          message: "Não foi possível enviar, conexão indisponível.",
          code: 0,
        });
        setEnviando(false);
      }
    } catch (err) {
      mostrarErro(err);
      setEnviando(false);
    }
  }

  if (carregandoChats)
    return <LoadingSpinner fullPage label="Carregando suas conversas..." />;

  return (
    <div className="chat-page">
      <ChatSidebar
        chats={chats}
        chatAtivo={chatAtivo}
        onSelecionarChat={selecionarChat}
        onNovoChat={handleNovoChat}
        onEscolherTipoIA={() => setModalNovoChatAberto(true)}
        mostrarSeletorTipo={(usuario?.tiposIA?.length || 0) > 1}
        onAbrirPlanos={() => navigate("/planos")}
        usuario={usuario}
        onLogout={logout}
        aberta={sidebarAberta}
        onFechar={() => setSidebarAberta(false)}
      />

      <div className="chat-main">
        {!chatAtivo ? (
          <div className="chat-empty-state">
            <button
              className="chat-menu-btn chat-menu-btn-empty"
              onClick={() => setSidebarAberta(true)}
              title="Abrir menu"
            >
              ☰
            </button>
            <h2>Nenhuma conversa selecionada</h2>
            <p>Clique em "Novo chat" para começar a conversar com sua IA.</p>
          </div>
        ) : (
          <>
            <header className="chat-main-header">
              <button
                className="chat-menu-btn"
                onClick={() => setSidebarAberta(true)}
                title="Abrir menu"
              >
                ☰
              </button>
              <h2>{chatAtivo.titulo || chatAtivo.nomeTipoIA}</h2>
              <span
                className={`chat-status ${conectado ? "chat-status-online" : "chat-status-offline"}`}
              >
                {conectado ? "Conectado" : "Conectando..."}
              </span>
            </header>

            <div className="chat-messages">
              {carregandoMensagens ? (
                <LoadingSpinner label="Carregando mensagens..." />
              ) : (
                <>
                  {mensagens.map((m) => (
                    <ChatMessage key={m.id} mensagem={m} />
                  ))}
                  {enviando && <ChatTypingIndicator />}
                  <div ref={mensagensFimRef} />
                </>
              )}
            </div>

            <ChatInput
              idPlano={usuario?.idPlano}
              onEnviar={handleEnviarMensagem}
              enviando={enviando}
            />
          </>
        )}
      </div>

      {modalNovoChatAberto && (
        <NewChatModal
          tipos={usuario?.tiposIA || []}
          onSelecionar={(tipo) => criarNovoChatComTipo(tipo.id)}
          onClose={() => setModalNovoChatAberto(false)}
        />
      )}
    </div>
  );
}
