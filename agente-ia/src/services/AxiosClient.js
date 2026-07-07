import axios from "axios";

// Rotas que NÃO precisam de token no header (regra de negócio)
const ROTAS_PUBLICAS = ["/auth/login", "/auth/register"];

export const ApiBaseURL = import.meta.env.VITE_API_URL;

const restClientAxios = axios.create({
  baseURL: ApiBaseURL,
});

restClientAxios.interceptors.request.use((config) => {
  const isPublica = ROTAS_PUBLICAS.some((rota) => config.url?.includes(rota));
  if (!isPublica) {
    const token = sessionStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

restClientAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (
      error.response &&
      (error.response.status === 401 || error.response.status === 403)
    ) {
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("usuario");
      window.location.href = "/login";
    }

    // Normaliza o erro no formato { message, code } que a API sempre retorna
    const apiError = {
      message:
        error.response?.data?.message ||
        "Não foi possível se comunicar com o servidor. Tente novamente.",
      code: error.response?.status || 0,
    };

    return Promise.reject(apiError);
  },
);

export default restClientAxios;
