import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AITypeCard from "../../components/Aitypecard.jsx";
import ButtonComponent from "../../components/ButtonComponent.jsx";
import LoadingSpinner from "../../components/LoadingSpinner.jsx";
import { buscarTiposIA, salvarTiposIA } from "./AITypesRepository.js";
import { useAuth } from "../../contexts/AuthContext.jsx";
import { useErro } from "../../contexts/ErrorContext.jsx";
import { limiteIA } from "../../helpers/Planohelper.js";
import "../ia_type/AITypes.css";

export function AITypes() {
  const [tipos, setTipos] = useState([]);
  const [selecionados, setSelecionados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [enviando, setEnviando] = useState(false);

  const navigate = useNavigate();
  const { usuario, setUsuario } = useAuth();
  const { mostrarErro } = useErro();

  const limite = limiteIA(usuario?.idPlano);
  const ilimitado = limite === Infinity;

  useEffect(() => {
    async function carregar() {
      try {
        const data = await buscarTiposIA();
        setTipos(data);
      } catch (err) {
        mostrarErro(err);
      } finally {
        setCarregando(false);
      }
    }
    carregar();
  }, []);

  function toggleSelecao(tipo) {
    setSelecionados((prev) => {
      const jaSelecionado = prev.find((t) => t.id === tipo.id);
      if (jaSelecionado) return prev.filter((t) => t.id !== tipo.id);
      if (!ilimitado && prev.length >= limite) return prev; // respeita limite do plano
      return [...prev, tipo];
    });
  }

  async function handleContinuar() {
    if (!selecionados.length) return;
    setEnviando(true);
    try {
      const data = await salvarTiposIA(selecionados.map((t) => t.id));
      setUsuario({ ...usuario, ...data.usuario });
      navigate("/chat");
    } catch (err) {
      mostrarErro(err);
    } finally {
      setEnviando(false);
    }
  }

  if (carregando)
    return <LoadingSpinner fullPage label="Carregando tipos de IA..." />;

  return (
    <div className="ai-types-page">
      <div className="ai-types-header">
        <h1>Escolha sua IA</h1>
        <p>
          {ilimitado
            ? "Seu plano permite conversar sobre qualquer assunto, escolha quantas quiser"
            : `Seu plano permite escolher até ${limite} tipo${limite > 1 ? "s" : ""} de IA`}
        </p>
      </div>

      <div className="ai-types-grid">
        {tipos.map((tipo) => (
          <AITypeCard
            key={tipo.id}
            tipo={tipo}
            selecionado={!!selecionados.find((t) => t.id === tipo.id)}
            onSelecionar={toggleSelecao}
            desabilitado={
              !ilimitado &&
              selecionados.length >= limite &&
              !selecionados.find((t) => t.id === tipo.id)
            }
          />
        ))}
      </div>

      <div className="ai-types-actions">
        <ButtonComponent
          onClick={handleContinuar}
          disabled={!selecionados.length}
          loading={enviando}
        >
          Começar a conversar
        </ButtonComponent>
      </div>
    </div>
  );
}
