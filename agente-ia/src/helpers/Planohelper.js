// Regras de negócio dos planos, espelhando o que a API deve validar também.
// idPlano: 1 = Free (padrão do cadastro) | 2 = Básico | 3 = Medium | 4 = Pro

export const PLANO_FREE = 1;
export const PLANO_BASICO = 2;
export const PLANO_MEDIUM = 3;
export const PLANO_PRO = 4;

export function permiteFoto(idPlano) {
  return idPlano === PLANO_MEDIUM || idPlano === PLANO_PRO;
}

export function permiteArquivo(idPlano) {
  return idPlano === PLANO_MEDIUM || idPlano === PLANO_PRO;
}

export function permiteAudio(idPlano) {
  return idPlano === PLANO_PRO;
}

// Quantidade de tipos de IA que o usuário pode escolher (Infinity = ilimitado)
export function limiteIA(idPlano) {
  if (idPlano === PLANO_FREE) return 1;
  if (idPlano === PLANO_BASICO) return 1;
  if (idPlano === PLANO_MEDIUM) return 2;
  if (idPlano === PLANO_PRO) return Infinity;
  return 0;
}

// Limite de arquivos por mensagem (medium = 1x arquivo, pro = ilimitado)
export function limiteArquivosPorMensagem(idPlano) {
  if (idPlano === PLANO_MEDIUM) return 1;
  if (idPlano === PLANO_PRO) return Infinity;
  return 0;
}
