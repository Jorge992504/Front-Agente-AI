import restClientAxios from "../../services/AxiosClient";

// GET /chats
// response: [{ id, titulo, idTipoIA, nomeTipoIA, atualizadoEm }]
export async function buscarChats() {
  const { data } = await restClientAxios.get("/chats");
  return data;
}

// GET /chats/:id/mensagens
// response: [{ id, remetente: "usuario"|"ia", texto, foto, arquivo, audio, criadoEm }]
export async function buscarMensagens(idChat) {
  const { data } = await restClientAxios.get(`/chats/${idChat}/mensagens`);
  return data;
}

// POST /chats  body: { idTipoIA }
// response: { id, titulo, idTipoIA, nomeTipoIA, atualizadoEm }
export async function criarChat(idTipoIA) {
  const { data } = await restClientAxios.post("/chats", { idTipoIA });
  return data;
}

// DELETE /chats/:id
export async function excluirChat(idChat) {
  await restClientAxios.delete(`/chats/${idChat}`);
}
