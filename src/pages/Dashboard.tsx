import React from "react";
import { Users, DollarSign, UserX, UserCheck } from "lucide-react";
import StatCard from "../components/Dashboard/StatCard";
import {
  RevenueChart,
  InadimplentesChart,
  PlanosChart,
} from "../components/Dashboard/Charts";
import RecentStudents from "../components/Dashboard/RecentStudents";

const DashboardPage: React.FC = () => (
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
