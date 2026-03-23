import React from "react";
import { Search, Bell, Menu } from "lucide-react";
import type { TopbarProps } from "../../types";

const Topbar: React.FC<TopbarProps> = ({ setMobileOpen }) => {
  return (
    <header style={{
      background: "#ffffff",
      borderBottom: "1px solid #e2e8f0",
      padding: "0 24px",
      height: "64px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      position: "sticky",
      top: 0,
      zIndex: 30,
      boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
      flexShrink: 0,
    }}>
      {/* Left */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <button
          onClick={() => setMobileOpen(true)}
          style={{
            border: "none", background: "none",
            cursor: "pointer", padding: "4px",
            display: "flex", alignItems: "center",
          }}
        >
          <Menu size={22} color="#64748b" />
        </button>

        <div style={{
          display: "flex", alignItems: "center", gap: "8px",
          background: "#f8fafc", borderRadius: "12px",
          padding: "8px 14px", border: "1px solid #e2e8f0",
        }}>
          <Search size={15} color="#94a3b8" />
          <input
            placeholder="Buscar aluno..."
            style={{
              border: "none", background: "none",
              outline: "none", fontSize: "13px",
              color: "#475569", width: "160px",
            }}
          />
        </div>
      </div>

      {/* Right */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <div style={{ position: "relative", cursor: "pointer" }}>
          <Bell size={20} color="#64748b" />
          <div style={{
            position: "absolute", top: -2, right: -2,
            width: 8, height: 8, borderRadius: "50%",
            background: "#ef4444",
          }} />
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}>
          <div style={{
            width: 36, height: 36, borderRadius: "10px",
            background: "linear-gradient(135deg, #3B82F6, #6366F1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontSize: "12px", fontWeight: 700,
          }}>
            AD
          </div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: 600, color: "#0f172a" }}>Admin</div>
            <div style={{ fontSize: "11px", color: "#94a3b8" }}>Gerente</div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
