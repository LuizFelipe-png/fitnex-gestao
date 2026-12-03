// A versão "de verdade" do banco: cada função chama uma rota da API (Node + Express).
// As páginas continuam importando de "@/lib/banco" e nada mais precisa mudar.
import { chamarApi } from "@/lib/api";

// ---------- modalidades
export const listarModalidades = () => chamarApi("/modalidades");
export const criarModalidade = (dados) =>
  chamarApi("/modalidades", { method: "POST", body: dados });
export const atualizarModalidade = (id, dados) =>
  chamarApi(`/modalidades/${id}`, { method: "PUT", body: dados });
export const excluirModalidade = (id) =>
  chamarApi(`/modalidades/${id}`, { method: "DELETE" });

// ---------- turmas
export const listarTurmas = () => chamarApi("/turmas");
export const buscarTurma = (id) => chamarApi(`/turmas/${id}`);
export const criarTurma = (dados) =>
  chamarApi("/turmas", { method: "POST", body: dados });
export const atualizarTurma = (id, dados) =>
  chamarApi(`/turmas/${id}`, { method: "PUT", body: dados });
export const excluirTurma = (id) =>
  chamarApi(`/turmas/${id}`, { method: "DELETE" });

// ---------- usuários
export const cadastrarUsuario = (dados) =>
  chamarApi("/usuarios", { method: "POST", body: dados });
export const fazerLogin = (dados) =>
  chamarApi("/login", { method: "POST", body: dados }); // { token, nome }