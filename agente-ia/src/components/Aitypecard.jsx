import "./css/Aitypecard.css";

export default function AITypeCard({
  tipo,
  selecionado,
  onSelecionar,
  desabilitado,
}) {
  return (
    <div
      className={`ai-card ${selecionado ? "ai-card-selected" : ""} ${
        desabilitado ? "ai-card-disabled" : ""
      }`}
      onClick={() => !desabilitado && onSelecionar(tipo)}
    >
      <div className="ai-card-icon">{tipo.icone || "🤖"}</div>
      <h4>{tipo.nome}</h4>
      <p>{tipo.descricao}</p>
    </div>
  );
}
