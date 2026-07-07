import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InputComponent from "../../components/InputComponent.jsx";
import ButtonComponent from "../../components/ButtonComponent";
import { login } from "./LoginRepository";
import { salvarSessao } from "../../services/AuthService";
import { useAuth } from "../../contexts/AuthContext";
import { useErro } from "../../contexts/ErrorContext";
import "./Login.css";

export function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { setUsuario } = useAuth();
  const { mostrarErro } = useErro();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login({ email, senha });
      salvarSessao(data);
      setUsuario(data.usuario);

      // O plano sempre existe (Free é atribuído no cadastro); só falta checar os tipos de IA
      if (!data.usuario.tiposIA?.length) {
        navigate("/tipos-ia");
      } else {
        navigate("/chat");
      }
    } catch (err) {
      mostrarErro(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Bem-vindo de volta</h1>
        <p className="auth-subtitle">
          Entre para continuar sua conversa com a IA
        </p>

        <InputComponent
          label="E-mail"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="seu@email.com"
          required
        />
        <InputComponent
          label="Senha"
          type="password"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          placeholder="••••••••"
          required
        />

        <ButtonComponent type="submit" fullWidth loading={loading}>
          Entrar
        </ButtonComponent>

        <p className="auth-footer">
          Ainda não tem conta? <Link to="/register">Cadastre-se</Link>
        </p>
      </form>
    </div>
  );
}
