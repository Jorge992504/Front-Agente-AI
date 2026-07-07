import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InputComponent from "../../components/InputComponent";
import ButtonComponent from "../../components/ButtonComponent";
import { cadastrar } from "./RegisterRepository";
import { salvarSessao } from "../../services/AuthService";
import { useAuth } from "../../contexts/AuthContext";
import { useErro } from "../../contexts/ErrorContext";
import "../login/Login.css";

export function Register() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { setUsuario } = useAuth();
  const { mostrarErro } = useErro();

  async function handleSubmit(e) {
    e.preventDefault();

    if (senha !== confirmarSenha) {
      mostrarErro({ message: "As senhas não coincidem.", code: 0 });
      return;
    }

    setLoading(true);
    try {
      const data = await cadastrar({ nome, email, senha });
      salvarSessao(data);
      setUsuario(data.usuario);
      // Plano Free já vem atribuído automaticamente no cadastro (regra da API),
      // então o usuário só escolhe o tipo de IA antes de entrar no chat.
      navigate("/tipos-ia");
    } catch (err) {
      mostrarErro(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Crie sua conta</h1>
        <p className="auth-subtitle">Comece a usar sua IA em poucos segundos</p>

        <InputComponent
          label="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Seu nome completo"
          required
        />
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
        <InputComponent
          label="Confirmar senha"
          type="password"
          value={confirmarSenha}
          onChange={(e) => setConfirmarSenha(e.target.value)}
          placeholder="••••••••"
          required
        />

        <ButtonComponent type="submit" fullWidth loading={loading}>
          Criar conta
        </ButtonComponent>

        <p className="auth-footer">
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </form>
    </div>
  );
}
