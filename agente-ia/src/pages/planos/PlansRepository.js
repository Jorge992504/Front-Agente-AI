import restClientAxios from "../../services/AxiosClient";

// GET /planos  (a API não retorna mais o plano Free aqui, só os pagos)
// response: [{ id, nome, preco, recursos: [string], destaque: bool }]
export async function buscarPlanos() {
  const { data } = await restClientAxios.get("/planos");
  return data;
}

// POST /pagamento/checkout  body: { idPlano }
// response: { checkoutUrl }
export async function criarCheckout(idPlano) {
  const { data } = await restClientAxios.post("/pagamento/checkout", {
    idPlano,
  });
  return data;
}
