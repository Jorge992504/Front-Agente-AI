export function formatarHora(dataISO) {
  if (!dataISO) return "";
  const data = new Date(dataISO);
  return data.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatarDataChat(dataISO) {
  if (!dataISO) return "";
  const data = new Date(dataISO);
  const hoje = new Date();
  const mesmodia = data.toDateString() === hoje.toDateString();
  if (mesmodia) return formatarHora(dataISO);
  return data.toLocaleDateString("pt-BR");
}

export function arquivoParaBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
