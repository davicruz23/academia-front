import React, { useState } from "react";
import { Users, DollarSign, UserX, UserCheck } from "lucide-react";
import Sidebar from "../components/Dashboard/Sidebar";
import Topbar from "../components/Dashboard/Topbar";
import StatCard from "../components/Dashboard/StatCard";
import {
  RevenueChart,
  InadimplentesChart,
  PlanosChart,
} from "../components/Dashboard/Charts";
import RecentStudents from "../components/Dashboard/RecentStudents";
import AlunosPage from "./AlunosPage";
import NovoAlunoPage from "./NovoAlunoPage";
import type { NovoAlunoForm } from "./NovoAlunoPage";

type PageView =
  | "dashboard"
  | "alunos"
  | "novo-aluno"
  | "pagamentos"
  | "inadimplentes"
  | "atividades"
  | "agenda"
  | "configuracoes";

const DashboardPage: React.FC = () => {
  const [sideOpen, setSideOpen] = useState<boolean>(true);
  const [activeMenu, setActiveMenu] = useState<PageView>("dashboard");
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const sidebarWidth = sideOpen ? 240 : 70;

  const handleMenuChange = (id: string) => setActiveMenu(id as PageView);

  const handleSalvarAluno = (dados: NovoAlunoForm) => {
    console.log("Novo aluno:", dados);
    // TODO: chamar API Java aqui
    setActiveMenu("alunos");
  };

  const renderPage = () => {
    switch (activeMenu) {
      case "alunos":
        return <AlunosPage onNovo={() => setActiveMenu("novo-aluno")} />;
      case "novo-aluno":
        return (
          <NovoAlunoPage
            onVoltar={() => setActiveMenu("alunos")}
            onSalvar={handleSalvarAluno}
          />
        );
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f1f5f9",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
      }}
    >
      <Sidebar
        sideOpen={sideOpen}
        setSideOpen={setSideOpen}
        activeMenu={activeMenu === "novo-aluno" ? "alunos" : activeMenu}
        setActiveMenu={handleMenuChange}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />
      <main
        style={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {" "}
        <Topbar setMobileOpen={setMobileOpen} />
        {renderPage()}
      </main>
    </div>
  );
};

const DashboardHome: React.FC = () => (
  <div style={{ padding: "24px", flex: 1 }}>
    <div style={{ marginBottom: "24px" }}>
      <h2
        style={{
          fontSize: "20px",
          fontWeight: 700,
          color: "#0f172a",
          margin: 0,
        }}
      >
        Dashboard
      </h2>
      <p style={{ color: "#64748b", fontSize: "13px", margin: "4px 0 0" }}>
        Visão geral da academia — Março 2026
      </p>
    </div>
    <div
      style={{
        display: "flex",
        gap: "16px",
        flexWrap: "wrap",
        marginBottom: "20px",
      }}
    >
      <StatCard
        icon={Users}
        label="Alunos Ativos"
        value="312"
        sub="total matriculados"
        color="#3B82F6"
        trend={5}
      />
      <StatCard
        icon={DollarSign}
        label="Receita Mensal"
        value="R$16.8k"
        sub="vs meta R$15k"
        color="#22c55e"
        trend={12}
      />
      <StatCard
        icon={UserX}
        label="Inadimplentes"
        value="14"
        sub="em aberto"
        color="#ef4444"
        trend={-26}
      />
      <StatCard
        icon={UserCheck}
        label="Novos Alunos"
        value="28"
        sub="este mês"
        color="#f59e0b"
        trend={8}
      />
    </div>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "20px",
        marginBottom: "20px",
      }}
    >
      <RevenueChart />
      <InadimplentesChart />
    </div>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "20px",
      }}
    >
      <PlanosChart />
      <RecentStudents />
    </div>
  </div>
);

export default DashboardPage;
