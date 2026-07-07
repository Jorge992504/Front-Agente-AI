// WebSocket por conversa: conecta quando o usuário entra num chat, desconecta ao sair.
// Payload de envio:   { type: "message", idConversa, message, foto, arquivo, audio }
// Payload de recebimento: { type: "message", idConversa, remetente, texto, foto, arquivo, audio, criadoEm }
//                          { type: "error", message, code }

const urlSocket = import.meta.env.VITE_SOCKET_URL;

let socket = null;
let reconnectTimeout = null;

export function conectarWebSocket({
  idConversa,
  onOpen,
  onMessage,
  onClose,
  onError,
}) {
  const token = sessionStorage.getItem("token");

  socket = new WebSocket(`${urlSocket}/chat/${idConversa}?token=${token}`);

  socket.onopen = () => {
    console.log("WebSocket conectado");
    if (onOpen) onOpen();
  };

  socket.onmessage = (event) => {
    try {
      const body = JSON.parse(event.data);
      if (onMessage) onMessage(body);
    } catch {
      if (onMessage) onMessage(event.data);
    }
  };

  socket.onclose = () => {
    console.log("WebSocket desconectado");
    if (onClose) onClose();
  };

  socket.onerror = (error) => {
    console.log("Erro WebSocket: ", error);
    if (onError) onError(error);
  };

  return socket;
}

export function enviarMensagemSocket({
  idConversa,
  message,
  foto = null,
  arquivo = null,
  audio = null,
}) {
  if (!socket || socket.readyState !== WebSocket.OPEN) {
    console.warn("WebSocket não está conectado");
    return false;
  }
  socket.send(
    JSON.stringify({
      type: "message",
      idConversa,
      message,
      foto,
      arquivo,
      audio,
    }),
  );
  return true;
}

export function desconectarWebSocket() {
  if (reconnectTimeout) clearTimeout(reconnectTimeout);
  if (socket) {
    socket.onclose = null; // evita reconectar ao fechar manualmente
    socket.close();
    socket = null;
  }
}
