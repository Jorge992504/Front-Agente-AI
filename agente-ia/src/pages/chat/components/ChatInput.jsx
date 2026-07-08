import { useRef, useState } from "react";
import {
  permiteFoto,
  permiteArquivo,
  permiteAudio,
} from "../../../helpers/Planohelper.js";
import "./ChatInput.css";

export default function ChatInput({ idPlano, onEnviar, enviando }) {
  const [texto, setTexto] = useState("");
  const [foto, setFoto] = useState(null);
  const [arquivo, setArquivo] = useState(null);
  const [audio, setAudio] = useState(null);

  const fotoInputRef = useRef(null);
  const arquivoInputRef = useRef(null);
  const audioInputRef = useRef(null);

  function limparAnexos() {
    setFoto(null);
    setArquivo(null);
    setAudio(null);
    if (fotoInputRef.current) fotoInputRef.current.value = "";
    if (arquivoInputRef.current) arquivoInputRef.current.value = "";
    if (audioInputRef.current) audioInputRef.current.value = "";
  }

  function handleEnviar() {
    if (!texto.trim() && !foto && !arquivo && !audio) return;
    onEnviar({ texto: texto.trim(), foto, arquivo, audio });
    setTexto("");
    limparAnexos();
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleEnviar();
    }
  }

  return (
    <div className="chat-input-container">
      {(foto || arquivo || audio) && (
        <div className="chat-input-preview">
          {foto && <span>🖼️ {foto.name}</span>}
          {arquivo && <span>📎 {arquivo.name}</span>}
          {audio && <span>🎤 {audio.name}</span>}
          <button onClick={limparAnexos}>remover</button>
        </div>
      )}

      <div className="chat-input-bar">
        {permiteFoto(idPlano) && (
          <>
            <button
              type="button"
              className="chat-input-icon-btn"
              title="Enviar foto"
              onClick={() => fotoInputRef.current?.click()}
            >
              🖼️
            </button>
            <input
              type="file"
              accept="image/*"
              ref={fotoInputRef}
              hidden
              onChange={(e) => setFoto(e.target.files[0] || null)}
            />
          </>
        )}

        {permiteArquivo(idPlano) && (
          <>
            <button
              type="button"
              className="chat-input-icon-btn"
              title="Enviar arquivo"
              onClick={() => arquivoInputRef.current?.click()}
            >
              📎
            </button>
            <input
              type="file"
              ref={arquivoInputRef}
              hidden
              onChange={(e) => setArquivo(e.target.files[0] || null)}
            />
          </>
        )}

        {permiteAudio(idPlano) && (
          <>
            <button
              type="button"
              className="chat-input-icon-btn"
              title="Enviar áudio"
              onClick={() => audioInputRef.current?.click()}
            >
              🎤
            </button>
            <input
              type="file"
              accept="audio/*"
              ref={audioInputRef}
              hidden
              onChange={(e) => setAudio(e.target.files[0] || null)}
            />
          </>
        )}

        <textarea
          className="chat-input-textarea"
          placeholder="Digite sua mensagem..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
        />

        <button
          className="chat-input-send-btn"
          onClick={handleEnviar}
          disabled={enviando || (!texto.trim() && !foto && !arquivo && !audio)}
        >
          {enviando ? "..." : "➤"}
        </button>
      </div>
    </div>
  );
}
