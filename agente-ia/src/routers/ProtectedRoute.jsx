import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";

export default function ProtectedRoute({ children }) {
  const { usuario, carregando } = useAuth();

  if (carregando) {
    return <LoadingSpinner fullPage label="Validando sessão..." />;
  }

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
