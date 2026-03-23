import React, { useState } from "react";
import { Search, Plus, Filter, Eye, Pencil, Trash2 } from "lucide-react";
import type { Aluno } from "../types";
import { alunosRecentes } from "../data/mockData";

// dados mock expandidos
const todosAlunos: Aluno[] = [
  ...alunosRecentes,
  { id: 6,  nome: "Lucas Almeida",       plano: "Mensal",     status: "ativo",        venc: "28/03/2026" },
  { id: 7,  nome: "Mariana Rodrigues",   plano: "Anual",      status: "ativo",        venc: "10/01/2027" },
  { id: 8,  nome: "Pedro Henrique Lima", plano: "Trimestral", status: "inadimplente", venc: "01/03/2026" },
  { id: 9,  nome: "Camila Ferreira",     plano: "Semestral",  status: "ativo",        venc: "20/08/2026" },
  { id: 10, nome: "Thiago Nascimento",   plano: "Mensal",     status: "ativo",        venc: "31/03/2026" },
];

type Filtro = "todos" | "ativo" | "inadimplente";

interface AlunosPageProps {
  onNovo: () => void;
}

const badgeStyle = (ativo: boolean): React.CSSProperties => ({
  fontSize: "11px",
  fontWeight: 600,
  padding: "3px 10px",
  borderRadius: "8px",
  background: ativo ? "#dcfce7" : "#fee2e2",
  color: ativo ? "#16a34a" : "#dc2626",
  whiteSpace: "nowrap",
});

const AlunosPage: React.FC<AlunosPageProps> = ({ onNovo }) => {
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todos");

  const alunos = todosAlunos.filter((a) => {
    const matchBusca = a.nome.toLowerCase().includes(busca.toLowerCase());
    const matchFiltro = filtro === "todos" || a.status === filtro;
    return matchBusca && matchFiltro;
  });

  return (
    <div style={{ padding: "24px", fontFamily: "'Segoe UI', system-ui, sans-serif" }}>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px", flexWrap: "wrap", gap: "12px" }}>
        <div>
          <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#0f172a", margin: 0 }}>Alunos</h2>
          <p style={{ color: "#64748b", fontSize: "13px", margin: "4px 0 0" }}>
            {alunos.length} aluno{alunos.length !== 1 ? "s" : ""} encontrado{alunos.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          onClick={onNovo}
          style={{
            display: "flex", alignItems: "center", gap: "8px",
            padding: "10px 18px", borderRadius: "12px", border: "none",
            background: "linear-gradient(135deg, #3B82F6, #6366F1)",
            color: "white", fontSize: "14px", fontWeight: 600,
            cursor: "pointer", boxShadow: "0 4px 14px rgba(99,102,241,0.35)",
          }}
        >
          <Plus size={16} />
          Novo Aluno
        </button>
      </div>

      {/* Filters bar */}
      <div style={{
        background: "#ffffff", borderRadius: "16px", padding: "16px 20px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: "20px",
        display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap",
      }}>
        {/* Search */}
        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          background: "#f8fafc", borderRadius: "10px",
          padding: "8px 14px", border: "1px solid #e2e8f0", flex: 1, minWidth: "180px",
        }}>
          <Search size={15} color="#94a3b8" />
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar por nome..."
            style={{
              border: "none", background: "none", outline: "none",
              fontSize: "13px", color: "#475569", width: "100%",
            }}
          />
        </div>

        {/* Status filter */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Filter size={14} color="#94a3b8" />
          {(["todos", "ativo", "inadimplente"] as Filtro[]).map((f) => (
            <button
              key={f}
              onClick={() => setFiltro(f)}
              style={{
                padding: "7px 14px", borderRadius: "10px", border: "none",
                fontSize: "12px", fontWeight: 500, cursor: "pointer",
                background: filtro === f ? "#3B82F6" : "#f1f5f9",
                color: filtro === f ? "white" : "#64748b",
                transition: "all 0.15s",
              }}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{
        background: "#ffffff", borderRadius: "16px",
        boxShadow: "0 2px 12px rgba(0,0,0,0.06)", overflow: "hidden",
      }}>
        {/* Table header */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr auto",
          padding: "12px 20px",
          background: "#f8fafc",
          borderBottom: "1px solid #e2e8f0",
          gap: "12px",
        }}>
          {["Nome", "Plano", "Vencimento", "Status", "Ações"].map((h) => (
            <span key={h} style={{ fontSize: "11px", fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              {h}
            </span>
          ))}
        </div>

        {/* Rows */}
        {alunos.length === 0 ? (
          <div style={{ padding: "48px", textAlign: "center", color: "#94a3b8", fontSize: "14px" }}>
            Nenhum aluno encontrado.
          </div>
        ) : (
          alunos.map((aluno, idx) => {
            const ativo = aluno.status === "ativo";
            const iniciais = aluno.nome.split(" ").map((n) => n[0]).slice(0, 2).join("");
            return (
              <div
                key={aluno.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "2fr 1fr 1fr 1fr auto",
                  padding: "14px 20px",
                  gap: "12px",
                  alignItems: "center",
                  borderBottom: idx < alunos.length - 1 ? "1px solid #f1f5f9" : "none",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#fafafa"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                {/* Nome */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{
                    width: 34, height: 34, borderRadius: "10px", flexShrink: 0,
                    background: ativo ? "#dbeafe" : "#fee2e2",
                    color: ativo ? "#3B82F6" : "#ef4444",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "12px", fontWeight: 700,
                  }}>
                    {iniciais}
                  </div>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#0f172a" }}>{aluno.nome}</div>
                    <div style={{ fontSize: "11px", color: "#94a3b8" }}>ID #{aluno.id}</div>
                  </div>
                </div>

                {/* Plano */}
                <span style={{ fontSize: "13px", color: "#475569" }}>{aluno.plano}</span>

                {/* Vencimento */}
                <span style={{ fontSize: "13px", color: "#475569" }}>{aluno.venc}</span>

                {/* Status */}
                <span style={badgeStyle(ativo)}>{ativo ? "Ativo" : "Inadimplente"}</span>

                {/* Ações */}
                <div style={{ display: "flex", gap: "6px" }}>
                  <ActionBtn icon={<Eye size={14} />} title="Ver" color="#3B82F6" />
                  <ActionBtn icon={<Pencil size={14} />} title="Editar" color="#f59e0b" />
                  <ActionBtn icon={<Trash2 size={14} />} title="Excluir" color="#ef4444" />
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

// ── Mini botão de ação ────────────────────────────────────────
interface ActionBtnProps {
  icon: React.ReactNode;
  title: string;
  color: string;
}

const ActionBtn: React.FC<ActionBtnProps> = ({ icon, title, color }) => {
  const [hov, setHov] = useState(false);
  return (
    <button
      title={title}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 30, height: 30, borderRadius: "8px", border: "none",
        cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
        background: hov ? `${color}18` : "#f1f5f9",
        color: hov ? color : "#94a3b8",
        transition: "all 0.15s",
      }}
    >
      {icon}
    </button>
  );
};

export default AlunosPage;
