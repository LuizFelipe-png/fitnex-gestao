"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sair, useSessao } from "@/lib/sessao";
import styles from "./cabecalho.module.css";

const EVENTO_TEMA = "tema-mudou";

function assinarTema(avisar) {
  window.addEventListener(EVENTO_TEMA, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(EVENTO_TEMA, avisar);
    window.removeEventListener("storage", avisar);
  };
}

export default function Cabecalho() {
  const router = useRouter();
  const { usuario } = useSessao();
  const tema = useSyncExternalStore(
    assinarTema,
    () => localStorage.getItem("fitnex_tema") || "escuro",
    () => "escuro"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-tema", tema);
  }, [tema]);

  function alternarTema() {
    const proximo = tema === "escuro" ? "claro" : "escuro";
    localStorage.setItem("fitnex_tema", proximo);
    window.dispatchEvent(new Event(EVENTO_TEMA));
  }

  function handleLogout() {
    sair();
    router.push("/");
  }

  return (
    <header className={styles.header}>
      <div className={styles.conteudo}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcone}>⚡</span>
          <span>FitNex</span>
        </Link>

        <nav className={styles.nav}>
          <Link href="/" className={styles.link}>
            Turmas
          </Link>
          <Link href="/modalidades" className={styles.link}>
            Modalidades
          </Link>

          <button
            type="button"
            onClick={alternarTema}
            className={styles.btnTema}
            title={tema === "escuro" ? "Mudar para tema claro" : "Mudar para tema escuro"}
            aria-label="Alternar tema"
          >
            {tema === "escuro" ? "☀️" : "🌙"}
          </button>

          {usuario ? (
            <>
              <Link href="/turmas/novo" className={styles.btnNovo}>
                + Nova Turma
              </Link>
              <div className={styles.usuarioBox}>
                <span className={styles.avatar}>
                  {usuario.nome?.charAt(0).toUpperCase()}
                </span>
                <span className={styles.nomeUsuario}>{usuario.nome}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={styles.btnSair}
                >
                  Sair
                </button>
              </div>
            </>
          ) : (
            <Link href="/login" className={styles.btnEntrar}>
              Entrar
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}