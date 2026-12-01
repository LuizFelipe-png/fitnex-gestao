"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Carregando from "@/components/Carregando/Carregando";
import Filtro from "@/components/Filtro/Filtro";
import ListaTurmas from "@/components/ListaTurmas/ListaTurmas";
import Mensagem from "@/components/Mensagem/Mensagem";
import { listarModalidades, listarTurmas } from "@/lib/banco";
import { useSessao } from "@/lib/sessao";

export default function Home() {
  const { usuario } = useSessao();
  const [turmas, setTurmas] = useState([]);
  const [modalidades, setModalidades] = useState([]);
  const [busca, setBusca] = useState("");
  const [modalidadeId, setModalidadeId] = useState(0);
  const [dia, setDia] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    Promise.all([listarTurmas(), listarModalidades()])
      .then(([listaTurmas, listaModalidades]) => {
        setTurmas(listaTurmas);
        setModalidades(listaModalidades);
      })
      .catch((e) => setErro(e.message))
      .finally(() => setCarregando(false));
  }, []);

  const turmasFiltradas = turmas.filter((turma) => {
    const termo = busca.toLowerCase();
    const bateBusca =
      turma.nome.toLowerCase().includes(termo) ||
      turma.professor.toLowerCase().includes(termo);

    const bateModalidade =
      modalidadeId === 0 || Number(turma.modalidade_id) === modalidadeId;

    const bateDia =
      dia === "" || turma.dias_semana.toLowerCase().includes(dia.toLowerCase());

    return bateBusca && bateModalidade && bateDia;
  });

  if (carregando) return <Carregando />;

  return (
    <main style={{ maxWidth: "1100px", margin: "0 auto", padding: "32px 20px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "22px",
        }}
      >
        <h1 style={{ fontSize: "1.65rem", fontWeight: 800 }}>
          Turmas Disponíveis
        </h1>

        {usuario && (
          <Link
            href="/turmas/novo"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#ffffff",
              padding: "10px 18px",
              borderRadius: "10px",
              fontSize: "0.9rem",
              fontWeight: 700,
            }}
          >
            + Nova turma
          </Link>
        )}
      </div>

      <Mensagem tipo="erro">{erro}</Mensagem>

      <Filtro
        modalidades={modalidades}
        modalidadeId={modalidadeId}
        setModalidadeId={setModalidadeId}
        busca={busca}
        setBusca={setBusca}
        dia={dia}
        setDia={setDia}
      />

      <ListaTurmas turmas={turmasFiltradas} />
    </main>
  );
}