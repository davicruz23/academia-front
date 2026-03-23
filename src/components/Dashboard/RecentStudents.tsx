import React from "react";
import { alunosRecentes } from "../../data/mockData";
import type { Aluno } from "../../types";

const RecentStudents: React.FC = () => {
  return (
    <div style={{
      background: "#ffffff",
      borderRadius: "16px",
      padding: "20px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 600, color: "#0f172a" }}>
          Alunos Recentes
        </h3>
        <button style={{
          fontSize: "12px", color: "#3B82F6", border: "none",
          background: "none", cursor: "pointer", fontWeight: 500,
        }}>
          Ver todos →
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {alunosRecentes.map((aluno: Aluno) => {
          const ativo = aluno.status === "ativo";
          const iniciais = aluno.nome.split(" ").map((n) => n[0]).slice(0, 2).join("");

          return (
            <div key={aluno.id} style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "10px 12px",
              borderRadius: "12px",
              background: "#f8fafc",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{
                  width: 34,
                  height: 34,
                  borderRadius: "10px",
                  background: ativo ? "#dbeafe" : "#fee2e2",
                  color: ativo ? "#3B82F6" : "#ef4444",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: 700,
                  flexShrink: 0,
                }}>
                  {iniciais}
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f172a" }}>
                    {aluno.nome}
                  </div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "2px" }}>
                    {aluno.plano} · venc. {aluno.venc}
                  </div>
                </div>
              </div>
              <span style={{
                fontSize: "11px",
                fontWeight: 600,
                padding: "3px 10px",
                borderRadius: "8px",
                background: ativo ? "#dcfce7" : "#fee2e2",
                color: ativo ? "#16a34a" : "#dc2626",
                whiteSpace: "nowrap",
              }}>
                {ativo ? "Ativo" : "Inadim."}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentStudents;
