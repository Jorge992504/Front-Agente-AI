import restClientAxios from "./AxiosClient";

// GET /auth/validate -> { valid: boolean, usuario: {...} }
export async function validarToken() {
  const token = sessionStorage.getItem("token");
  if (!token) return { valid: false };

  try {
    const { data } = await restClientAxios.get("/auth/validate");
    return data; // { valid, usuario }
  } catch {
    return { valid: false };
  }
}

export function salvarSessao({ token, usuario }) {
  sessionStorage.setItem("token", token);
  sessionStorage.setItem("usuario", JSON.stringify(usuario));
}

export function limparSessao() {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("usuario");
}

export function getUsuarioLocal() {
  const raw = sessionStorage.getItem("usuario");
  return raw ? JSON.parse(raw) : null;
}
