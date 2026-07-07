import restClientAxios from "../../services/AxiosClient";

// POST /auth/login  body: { email, senha }
// response: { token, usuario: { id, nome, email, idPlano, tiposIA: [] } }
export async function login({ email, senha }) {
  const { data } = await restClientAxios.post("/auth/login", { email, senha });
  return data;
}
