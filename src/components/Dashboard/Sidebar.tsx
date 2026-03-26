import React from "react";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  AlertCircle,
  Activity,
  Calendar,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Dumbbell,
} from "lucide-react";
import type { SidebarProps } from "../../types";
import { useNavigate, useLocation } from "react-router-dom";

interface MenuItem {
  id: string;
  icon: React.ElementType;
  label: string;
}

const menuItems: MenuItem[] = [
  { id: "/inicio", icon: LayoutDashboard, label: "Dashboard" },
  { id: "/alunos", icon: Users, label: "Alunos" },
  { id: "/pagamentos", icon: CreditCard, label: "Pagamentos" },
  { id: "/inadimplentes", icon: AlertCircle, label: "Inadimplentes" },
  { id: "/atividades", icon: Activity, label: "Atividades" },
  { id: "/agenda", icon: Calendar, label: "Agenda" },
  { id: "/configuracoes", icon: Settings, label: "Configurações" },
];

const Sidebar: React.FC<SidebarProps> = ({
  sideOpen,
  setSideOpen,
  mobileOpen,
  setMobileOpen,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const width = sideOpen ? 240 : 70;

  return (
    <>
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 40,
          }}
        />
      )}

      <aside
        style={{
          minHeight: "100vh",
          width: `${width}px`,
          background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)",
          display: "flex",
          flexDirection: "column",
          transition: "width 0.25s ease",
          overflow: "hidden",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: sideOpen ? "20px 20px" : "20px 0",
            justifyContent: sideOpen ? "flex-start" : "center",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            minHeight: "70px",
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: "10px",
              background: "linear-gradient(135deg, #3B82F6, #6366F1)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Dumbbell size={20} color="white" />
          </div>

          {sideOpen && (
            <span
              style={{
                color: "white",
                fontWeight: 700,
                fontSize: "17px",
              }}
            >
              FitManager
            </span>
          )}
        </div>

        {/* Menu */}
        <nav
          style={{
            flex: 1,
            padding: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
          {menuItems.map(({ id, icon: Icon, label }) => {
            const active = location.pathname === id;

            return (
              <button
                key={id}
                onClick={() => {
                  navigate(id);
                  setMobileOpen(false);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: sideOpen ? "10px 14px" : "10px",
                  justifyContent: sideOpen ? "flex-start" : "center",
                  borderRadius: "10px",
                  border: "none",
                  cursor: "pointer",
                  background: active ? "rgba(59,130,246,0.2)" : "transparent",
                  color: active ? "#60a5fa" : "rgba(255,255,255,0.5)",
                  fontSize: "14px",
                  fontWeight: active ? 600 : 400,
                  width: "100%",
                  textAlign: "left",
                }}
              >
                <Icon size={18} />

                {sideOpen && (
                  <>
                    <span>{label}</span>

                    {active && (
                      <div
                        style={{
                          marginLeft: "auto",
                          width: 6,
                          height: 6,
                          borderRadius: "50%",
                          background: "#3B82F6",
                        }}
                      />
                    )}
                  </>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom */}
        <div
          style={{
            padding: "12px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <button
            onClick={() => setSideOpen((v) => !v)}
            style={{
              width: "100%",
              padding: "8px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              background: "rgba(255,255,255,0.06)",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            {sideOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>

          {sideOpen && (
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "10px 14px",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
                background: "transparent",
                color: "rgba(255,255,255,0.35)",
                fontSize: "13px",
                marginTop: "6px",
                width: "100%",
              }}
            >
              <LogOut size={16} />
              <span>Sair</span>
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
