import { pegarToken } from "@/lib/sessao";

// O endereço da API fica no .env.local: NEXT_PUBLIC_API_URL=http://localhost:3333
const URL_API = process.env.NEXT_PUBLIC_API_URL;

// Uma função só para falar com a API (usada pelo lib/banco-api.js).
// chamarApi("/turmas")                                   → GET
// chamarApi("/turmas", { method: "POST", body: dados })  → POST com o token
export async function chamarApi(caminho, opcoes = {}) {
  const token = pegarToken();
  let resposta;
  try {
    resposta = await fetch(URL_API + caminho, {
      method: opcoes.method || "GET",
      headers: {
        "Content-Type": "application/json",
        // com alguém logado, o token vai junto (a API confere com o JWT)
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: opcoes.body ? JSON.stringify(opcoes.body) : undefined,
    });
  } catch {
    // o fetch só "explode" quando nem chegou na API (fora do ar, endereço errado)
    throw new Error("Não foi possível falar com o servidor. Tente de novo.");
  }

  if (resposta.status === 204) return null; // excluiu: não tem corpo

  const dados = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    // 400, 401, 404, 409...: vira um erro com a mensagem da API
    throw new Error(dados.mensagem || dados.erro || "Algo deu errado. Tente de novo.");
  }
  return dados;
}