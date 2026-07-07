import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PlanCard from "../../components/PlanCard";
import ButtonComponent from "../../components/ButtonComponent";
import LoadingSpinner from "../../components/LoadingSpinner";
import { buscarPlanos, criarCheckout } from "./PlansRepository";
import { useAuth } from "../../contexts/AuthContext";
import { useErro } from "../../contexts/ErrorContext";
import "./Plans.css";

// Fallback local caso a API ainda não esteja pronta (a API é a fonte da verdade)
const PLANOS_PADRAO = [
  {
    id: 2,
    nome: "Básico",
    preco: 29.9,
    recursos: ["1 tipo de IA", "Mensagens de texto", "Histórico de conversas"],
  },
  {
    id: 3,
    nome: "Medium",
    preco: 59.9,
    destaque: true,
    recursos: [
      "2 tipos de IA",
      "Mensagens de texto",
      "Envio de foto",
      "1 arquivo por mensagem",
    ],
  },
  {
    id: 4,
    nome: "Pro",
    preco: 99.9,
    recursos: [
      "Tipos de IA ilimitados",
      "Mensagens de texto",
      "Envio de foto",
      "Envio de áudio",
      "Arquivos ilimitados",
    ],
  },
];

export function Plans() {
  const [planos, setPlanos] = useState([]);
  const [selecionado, setSelecionado] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [enviando, setEnviando] = useState(false);

  const navigate = useNavigate();
  const { usuario } = useAuth();
  const { mostrarErro } = useErro();

  useEffect(() => {
    async function carregar() {
      try {
        const data = await buscarPlanos();
        setPlanos(data?.length ? data : PLANOS_PADRAO);
      } catch (err) {
        setPlanos(PLANOS_PADRAO);
        mostrarErro(err);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  async function handleIrParaPagamento() {
    if (!selecionado) return;
    setEnviando(true);
    try {
      const { checkoutUrl } = await criarCheckout(selecionado.id);
      window.location.href = checkoutUrl; // sai do app e vai pro checkout do Mercado Pago
    } catch (err) {
      mostrarErro(err);
      setEnviando(false);
    }
  }

  if (carregando)
    return <LoadingSpinner fullPage label="Carregando planos..." />;

  return (
    <div className="plans-page">
      <div className="plans-header">
        <h1>Turbine sua IA</h1>
        <p>
          Seu plano atual: <strong>{usuario?.nomePlano || "Free"}</strong>
        </p>
      </div>

      <div className="plans-grid">
        {planos.map((plano) => (
          <PlanCard
            key={plano.id}
            plano={plano}
            selecionado={selecionado?.id === plano.id}
            onSelecionar={setSelecionado}
          />
        ))}
      </div>

      {selecionado && (
        <div className="plans-preview">
          <h3>O que você ganha com o {selecionado.nome}</h3>
          <ul>
            {selecionado.recursos.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
          <p className="plans-preview-note">
            Depois de confirmar o pagamento, você escolhe qual(is) tipo(s) de IA
            quer usar com o novo plano.
          </p>
        </div>
      )}

      <div className="plans-actions">
        <ButtonComponent variant="ghost" onClick={() => navigate("/chat")}>
          Voltar
        </ButtonComponent>
        <ButtonComponent
          onClick={handleIrParaPagamento}
          disabled={!selecionado}
          loading={enviando}
        >
          Ir para pagamento
        </ButtonComponent>
      </div>
    </div>
  );
}
