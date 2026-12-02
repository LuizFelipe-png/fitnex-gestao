import * as sessao from "@/lib/sessao";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

function erroHttp(status, mensagem) {
  const e = new Error(mensagem);
  e.status = status;
  return e;
}

function obterTokenAtual() {
  if (typeof sessao.pegarToken === "function") {
    return sessao.pegarToken();
  }
  if (typeof window !== "undefined") {
    return localStorage.getItem("token") || "";
  }
  return "";
}

async function requisicao(caminho, opcoes = {}) {
  const token = obterTokenAtual();
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(opcoes.headers || {}),
  };

  let resposta;
  try {
    resposta = await fetch(`${API_URL}${caminho}`, {
      ...opcoes,
      headers,
    });
  } catch {
    throw erroHttp(500, "Não foi possível conectar ao servidor da API.");
  }

  if (resposta.status === 204) return null;

  const corpo = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    const mensagem =
      corpo.mensagem ||
      corpo.erro ||
      corpo.message ||
      "Erro ao processar a solicitação.";
    throw erroHttp(resposta.status, mensagem);
  }

  return corpo;
}

export async function listarModalidades() {
  return requisicao("/modalidades");
}

export async function criarModalidade(dados) {
  const payload =
    typeof dados === "string"
      ? { nome: dados, descricao: "" }
      : { nome: dados?.nome, descricao: dados?.descricao || "" };

  return requisicao("/modalidades", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function atualizarModalidade(id, dados) {
  const payload =
    typeof dados === "string"
      ? { nome: dados, descricao: "" }
      : { nome: dados?.nome, descricao: dados?.descricao || "" };

  return requisicao(`/modalidades/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function excluirModalidade(id) {
  return requisicao(`/modalidades/${id}`, {
    method: "DELETE",
  });
}

export async function listarTurmas(modalidadeId = "") {
  const query = modalidadeId
    ? `?modalidade=${encodeURIComponent(modalidadeId)}`
    : "";
  return requisicao(`/turmas${query}`);
}

export async function buscarTurma(id) {
  return requisicao(`/turmas/${id}`);
}

export async function criarTurma(dados) {
  return requisicao("/turmas", {
    method: "POST",
    body: JSON.stringify({
      ...dados,
      vagas: Number(dados.vagas),
      modalidade_id: Number(dados.modalidade_id),
    }),
  });
}

export async function atualizarTurma(id, dados) {
  return requisicao(`/turmas/${id}`, {
    method: "PUT",
    body: JSON.stringify({
      ...dados,
      vagas: Number(dados.vagas),
      modalidade_id: Number(dados.modalidade_id),
    }),
  });
}

export async function excluirTurma(id) {
  return requisicao(`/turmas/${id}`, {
    method: "DELETE",
  });
}

export async function cadastrarUsuario(dados, emailArg, senhaArg) {
  const payload =
    typeof dados === "object"
      ? dados
      : { nome: dados, email: emailArg, senha: senhaArg };

  return requisicao("/usuarios", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fazerLogin(dados, senhaArg) {
  const payload =
    typeof dados === "object" ? dados : { email: dados, senha: senhaArg };

  const corpo = await requisicao("/login", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return {
    ...corpo,
    usuario: corpo.usuario || { nome: corpo.nome, email: payload.email },
  };
}