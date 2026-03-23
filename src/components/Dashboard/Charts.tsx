import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  revenueData,
  inadimplentesData,
  planosData,
} from "../../data/mockData";

const cardStyle: React.CSSProperties = {
  background: "#ffffff",
  borderRadius: "16px",
  padding: "20px",
  boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
};

const titleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: "15px",
  fontWeight: 600,
  color: "#0f172a",
};

const headerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: "16px",
};

// ── Receita vs Meta ──────────────────────────────────────────
export const RevenueChart: React.FC = () => (
  <div style={cardStyle}>
    <div style={headerStyle}>
      <h3 style={titleStyle}>Receita vs Meta</h3>
      <span
        style={{
          fontSize: "11px",
          color: "#94a3b8",
          background: "#f1f5f9",
          padding: "3px 10px",
          borderRadius: "8px",
        }}
      >
        6 meses
      </span>
    </div>
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={revenueData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="mes" tick={{ fontSize: 11, fill: "#94a3b8" }} />
        <YAxis
          tick={{ fontSize: 11, fill: "#94a3b8" }}
          tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}k`}
        />
        <Tooltip
          formatter={(v) =>
            typeof v === "number" ? `R$${v.toLocaleString("pt-BR")}` : "R$0"
          }
        />
        <Line
          type="monotone"
          dataKey="receita"
          stroke="#3B82F6"
          strokeWidth={2.5}
          dot={{ r: 4, fill: "#3B82F6" }}
          name="Receita"
        />
        <Line
          type="monotone"
          dataKey="meta"
          stroke="#e2e8f0"
          strokeWidth={2}
          strokeDasharray="5 5"
          dot={false}
          name="Meta"
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

// ── Inadimplentes ────────────────────────────────────────────
export const InadimplentesChart: React.FC = () => (
  <div style={cardStyle}>
    <div style={headerStyle}>
      <h3 style={titleStyle}>Inadimplentes</h3>
      <span
        style={{
          fontSize: "11px",
          fontWeight: 600,
          color: "#ef4444",
          background: "#fef2f2",
          padding: "3px 10px",
          borderRadius: "8px",
        }}
      >
        ↓ melhora
      </span>
    </div>
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={inadimplentesData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
        <XAxis dataKey="mes" tick={{ fontSize: 11, fill: "#94a3b8" }} />
        <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} />
        <Tooltip />
        <Bar
          dataKey="inadimplentes"
          fill="#ef4444"
          radius={[6, 6, 0, 0]}
          name="Inadimplentes"
        />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

// ── Planos ───────────────────────────────────────────────────
export const PlanosChart: React.FC = () => (
  <div style={cardStyle}>
    <h3 style={{ ...titleStyle, marginBottom: "16px" }}>
      Distribuição de Planos
    </h3>
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        flexWrap: "wrap",
      }}
    >
      <ResponsiveContainer width={150} height={150}>
        <PieChart>
          <Pie
            data={planosData}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={70}
            dataKey="value"
            paddingAngle={3}
          >
            {planosData.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => `${v}%`} />
        </PieChart>
      </ResponsiveContainer>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {planosData.map((p) => (
          <div
            key={p.name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "13px",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background: p.color,
                flexShrink: 0,
              }}
            />
            <span style={{ color: "#475569" }}>{p.name}</span>
            <span
              style={{
                color: "#0f172a",
                fontWeight: 600,
                marginLeft: "auto",
                paddingLeft: "12px",
              }}
            >
              {p.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
