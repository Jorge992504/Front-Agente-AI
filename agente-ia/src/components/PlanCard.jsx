import "./css/PlanCard.css";

export default function PlanCard({ plano, selecionado, onSelecionar }) {
  return (
    <div
      className={`plan-card ${selecionado ? "plan-card-selected" : ""} ${
        plano.destaque ? "plan-card-highlight" : ""
      }`}
      onClick={() => onSelecionar(plano)}
    >
      {plano.destaque && <span className="plan-badge">Mais popular</span>}
      <h3>{plano.nome}</h3>
      <div className="plan-price">
        <span className="plan-price-value">R$ {plano.preco.toFixed(2)}</span>
        <span className="plan-price-period">/mês</span>
      </div>
      <ul className="plan-features">
        {plano.recursos.map((r, i) => (
          <li key={i}>{r}</li>
        ))}
      </ul>
    </div>
  );
}
