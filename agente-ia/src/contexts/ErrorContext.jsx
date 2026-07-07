import { createContext, useContext, useState, useCallback } from "react";
import ErrorBanner from "../components/ErrorBanner";

const ErrorContext = createContext(null);

export function ErrorProvider({ children }) {
  const [erro, setErro] = useState(null); // { message, code }

  const mostrarErro = useCallback((err) => {
    // err pode vir do AxiosClient já normalizado: { message, code }
    setErro({
      message: err?.message || "Ocorreu um erro inesperado.",
      code: err?.code ?? 0,
    });
  }, []);

  const limparErro = useCallback(() => setErro(null), []);

  return (
    <ErrorContext.Provider value={{ mostrarErro, limparErro }}>
      {erro && (
        <ErrorBanner
          message={erro.message}
          code={erro.code}
          onClose={limparErro}
        />
      )}
      {children}
    </ErrorContext.Provider>
  );
}

export function useErro() {
  return useContext(ErrorContext);
}
