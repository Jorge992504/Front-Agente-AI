import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import ButtonComponent from "../../components/ButtonComponent";
import LoadingSpinner from "../../components/LoadingSpinner";
import { validarToken } from "../../services/AuthService";
import { useAuth } from "../../contexts/AuthContext";
import "./PagamentoRetorno.css";

export function PagamentoRetorno() {
  const [searchParams] = useSearchParams();
  const status = searchParams.get("status"); // aprovado | pendente | recusado
  const [verificando, setVerificando] = useState(true);

  const navigate = useNavigate();
  const { setUsuario } = useAuth();

  useEffect(() => {
    if (status !== "aprovado") {
      setVerificando(false);
      return;
    }

    // O plano só é liberado de verdade depois que o webhook do Mercado Pago confirma
    // o pagamento no back-end. Aqui a gente só revalida o usuário contra a API pra
    // pegar o plano atualizado.
    async function confirmar() {
      const resultado = await validarToken();
      if (resultado.valid) setUsuario(resultado.usuario);
      setVerificando(false);
    }
    confirmar();
  }, [status]);

  if (verificando)
    return <LoadingSpinner fullPage label="Confirmando seu pagamento..." />;

  if (status === "aprovado") {
    return (
      <div className="pagamento-retorno-page">
        <div className="pagamento-retorno-card">
          <h1>Pagamento aprovado 🎉</h1>
          <p>
            Seu plano foi atualizado. Agora escolha os tipos de IA que você quer
            usar.
          </p>
          <ButtonComponent onClick={() => navigate("/tipos-ia")}>
            Escolher tipos de IA
          </ButtonComponent>
        </div>
      </div>
    );
  }

  return (
    <div className="pagamento-retorno-page">
      <div className="pagamento-retorno-card">
        <h1>
          {status === "pendente"
            ? "Pagamento em análise"
            : "Pagamento não concluído"}
        </h1>
        <p>
          {status === "pendente"
            ? "Assim que for aprovado, seu plano é atualizado automaticamente."
            : "Não foi possível concluir o pagamento, tenta de novo."}
        </p>
        <ButtonComponent onClick={() => navigate("/planos")}>
          Voltar pros planos
        </ButtonComponent>
      </div>
    </div>
  );
}
