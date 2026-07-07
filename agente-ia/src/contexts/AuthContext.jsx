import { createContext, useContext, useEffect, useState } from "react";
import {
  validarToken,
  limparSessao,
  getUsuarioLocal,
} from "../services/AuthService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(getUsuarioLocal());
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    async function checarToken() {
      const token = sessionStorage.getItem("token");
      if (!token) {
        setCarregando(false);
        return;
      }

      const resultado = await validarToken();
      if (resultado.valid) {
        setUsuario(resultado.usuario);
      } else {
        limparSessao();
        setUsuario(null);
      }
      setCarregando(false);
    }
    checarToken();
  }, []);

  function logout() {
    limparSessao();
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, setUsuario, logout, carregando }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
