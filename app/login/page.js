"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { cadastrarUsuario, fazerLogin } from "@/lib/banco";
import { entrar } from "@/lib/sessao";
import styles from "./login.module.css";

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_SENHA = 6;

function CampoSenha({ name, placeholder }) {
  const [visivel, setVisivel] = useState(false);

  return (
    <div className={styles.campoSenha}>
      <input
        type={visivel ? "text" : "password"}
        name={name}
        placeholder={placeholder}
      />
      <button
        type="button"
        className={styles.btnOlho}
        onClick={() => setVisivel((v) => !v)}
        aria-label={visivel ? "Ocultar senha" : "Mostrar senha"}
        title={visivel ? "Ocultar senha" : "Mostrar senha"}
      >
        {visivel ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
            <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
            <line x1="1" y1="1" x2="23" y2="23" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        )}
      </button>
    </div>
  );
}

function Login() {
  const router = useRouter();
  const [painelAtivo, setPainelAtivo] = useState(false);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  function trocarPainel(ativo) {
    setPainelAtivo(ativo);
    setErro("");
    setSucesso("");
  }

  async function handleLogin(event) {
    event.preventDefault();
    setErro("");
    setSucesso("");

    const dados = new FormData(event.target);
    const email = String(dados.get("email") || "").trim();
    const senha = String(dados.get("senha") || "");

    if (!REGEX_EMAIL.test(email)) {
      setErro("Informe um e-mail válido.");
      return;
    }
    if (!senha) {
      setErro("Informe a senha.");
      return;
    }

    try {
      const resposta = await fazerLogin({ email, senha });
      entrar(resposta.token, resposta.nome);
      router.replace("/");
    } catch (e) {
      setErro(e.message);
    }
  }

  async function handleCadastro(event) {
    event.preventDefault();
    setErro("");
    setSucesso("");

    const dados = new FormData(event.target);
    const nome = String(dados.get("nome") || "").trim();
    const email = String(dados.get("email") || "").trim();
    const senha = String(dados.get("senha") || "");

    if (!nome) {
      setErro("O nome é obrigatório.");
      return;
    }
    if (!REGEX_EMAIL.test(email)) {
      setErro("Informe um e-mail válido.");
      return;
    }
    if (senha.length < MIN_SENHA) {
      setErro(`A senha deve ter no mínimo ${MIN_SENHA} caracteres.`);
      return;
    }

    try {
      await cadastrarUsuario({ nome, email, senha });
      event.target.reset();
      setSucesso("Conta criada! Agora faça seu login.");
      setPainelAtivo(false);
    } catch (e) {
      setErro(e.message);
    }
  }

  return (
    <main className={styles.wrapper}>
      <div
        className={`${styles.container} ${
          painelAtivo ? styles["right-panel-active"] : ""
        }`}
      >
        <div className={`${styles["form-container"]} ${styles["sign-up-container"]}`}>
          <form onSubmit={handleCadastro} noValidate>
            <h1>Criar conta</h1>
            <span className={styles.subtitulo}>Preencha seus dados para começar</span>

            {painelAtivo && erro && <p className={styles.erro}>{erro}</p>}

            <input type="text" name="nome" placeholder="Nome completo" />
            <input type="email" name="email" placeholder="E-mail" />
            <CampoSenha name="senha" placeholder="Senha (mín. 6 caracteres)" />
            <button type="submit" className={styles.btnPrimary}>
              Cadastrar
            </button>
          </form>
        </div>

        <div className={`${styles["form-container"]} ${styles["sign-in-container"]}`}>
          <form onSubmit={handleLogin} noValidate>
            <h1>Entrar</h1>
            <span className={styles.subtitulo}>Use seu e-mail e senha cadastrados</span>

            {!painelAtivo && erro && <p className={styles.erro}>{erro}</p>}
            {!painelAtivo && sucesso && <p className={styles.sucesso}>{sucesso}</p>}

            <input type="email" name="email" placeholder="E-mail" />
            <CampoSenha name="senha" placeholder="Senha" />
            <button type="submit" className={styles.btnPrimary}>
              Entrar
            </button>
          </form>
        </div>

        <div className={styles["overlay-container"]}>
          <div className={styles.overlay}>
            <div className={`${styles["overlay-panel"]} ${styles["overlay-left"]}`}>
              <h1>Bem-vindo de volta!</h1>
              <p>Já possui uma conta? Faça login aqui!</p>
              <button
                type="button"
                className={styles.ghost}
                onClick={() => trocarPainel(false)}
              >
                Já tenho conta
              </button>
            </div>

            <div className={`${styles["overlay-panel"]} ${styles["overlay-right"]}`}>
              <h1>Olá, visitante!</h1>
              <p>Não tem cadastro? Crie sua conta aqui!</p>
              <button
                type="button"
                className={styles.ghost}
                onClick={() => trocarPainel(true)}
              >
                Criar conta
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;