import restClientAxios from "../../services/AxiosClient";

// POST /auth/register  body: { nome, email, senha }
// response: { token, usuario: { id, nome, email, idPlano: null, tiposIA: [] } }
export async function cadastrar({ nome, email, senha }) {
  const { data } = await restClientAxios.post("/auth/register", {
    nome,
    email,
    senha,
  });
  return data;
}
