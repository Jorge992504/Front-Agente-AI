import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { Register } from "./pages/register/Register.jsx";
import { Login } from "./pages/login/Login.jsx";
import { App } from "./pages/app/App.jsx";
import { Plans } from "./pages/planos/Plans.jsx";
import { AITypes } from "./pages/ia_type/AITypes.jsx";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { ErrorProvider } from "./contexts/ErrorContext.jsx";
import ProtectedRoute from "../src/routers/Protectedroute.jsx";
import { PagamentoRetorno } from "./pages/pagamento/PagamentoRetorno.jsx";
import { Chat } from "./pages/chat/chat.jsx";

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ErrorProvider>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/planos"
            element={
              <ProtectedRoute>
                <Plans />
              </ProtectedRoute>
            }
          />
          <Route
            path="/tipos-ia"
            element={
              <ProtectedRoute>
                <AITypes />
              </ProtectedRoute>
            }
          />
          <Route
            path="/chat"
            element={
              <ProtectedRoute>
                <Chat />
              </ProtectedRoute>
            }
          />
          <Route
            path="/pagamento/retorno"
            element={
              <ProtectedRoute>
                <PagamentoRetorno />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </ErrorProvider>
  </BrowserRouter>,
);
