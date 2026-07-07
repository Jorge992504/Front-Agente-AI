import restClientAxios from "../../services/AxiosClient";

// GET /ia/tipos
// response: [{ id, nome, descricao, icone }]
export async function buscarTiposIA() {
  const { data } = await restClientAxios.get("/ia/tipos");
  return data;
}

// POST /usuario/ia  body: { idsTiposIA: number[] }
// response: { usuario }
export async function salvarTiposIA(idTipoIA) {
  console.log("Selecionados:", idTipoIA);
  const { data } = await restClientAxios.post("/usuario/ia", { idTipoIA });
  return data;
}
