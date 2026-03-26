import React, { useState } from "react";
import { Dumbbell } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState<string>("");
  const [senha, setSenha] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!email || !senha) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin();
      navigate("/inicio");
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        padding: "16px",
      }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: `${200 + i * 80}px`,
              height: `${200 + i * 80}px`,
              borderRadius: "50%",
              border: "1px solid rgba(59,130,246,0.1)",
              top: `${10 + i * 8}%`,
              left: `${5 + i * 5}%`,
              animation: `floatCircle ${3 + i}s ease-in-out infinite alternate`,
            }}
          />
        ))}
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: "400px",
          background: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.10)",
          borderRadius: "24px",
          padding: "40px",
          boxShadow: "0 25px 50px rgba(0,0,0,0.5)",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "64px",
              height: "64px",
              borderRadius: "18px",
              background: "linear-gradient(135deg, #3B82F6, #6366F1)",
              marginBottom: "14px",
              boxShadow: "0 8px 24px rgba(99,102,241,0.4)",
            }}
          >
            <Dumbbell size={30} color="white" />
          </div>
          <h1
            style={{
              color: "white",
              fontSize: "22px",
              fontWeight: 700,
              margin: 0,
            }}
          >
            FitManager
          </h1>
          <p
            style={{
              color: "rgba(255,255,255,0.40)",
              fontSize: "13px",
              marginTop: "4px",
              marginBottom: 0,
            }}
          >
            Painel Administrativo
          </p>
        </div>

        {/* Email */}
        <div style={{ marginBottom: "18px" }}>
          <label
            style={{
              display: "block",
              color: "rgba(255,255,255,0.55)",
              fontSize: "12px",
              fontWeight: 500,
              marginBottom: "6px",
            }}
          >
            E-mail
          </label>
          <input
            type="email"
            value={email}
            placeholder="admin@academia.com"
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              width: "100%",
              padding: "12px 16px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "white",
              fontSize: "14px",
              outline: "none",
              boxSizing: "border-box",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "rgba(99,102,241,0.7)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "rgba(255,255,255,0.12)";
            }}
          />
        </div>

        {/* Senha */}
        <div style={{ marginBottom: "24px" }}>
          <label
            style={{
              display: "block",
              color: "rgba(255,255,255,0.55)",
              fontSize: "12px",
              fontWeight: 500,
              marginBottom: "6px",
            }}
          >
            Senha
          </label>
          <input
            type="password"
            value={senha}
            placeholder="••••••••"
            onChange={(e) => setSenha(e.target.value)}
            onKeyDown={handleKeyDown}
            style={{
              width: "100%",
              padding: "12px 16px",
              borderRadius: "12px",
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "white",
              fontSize: "14px",
              outline: "none",
              boxSizing: "border-box",
              transition: "border-color 0.2s",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "rgba(99,102,241,0.7)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "rgba(255,255,255,0.12)";
            }}
          />
        </div>

        {/* Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          style={{
            width: "100%",
            padding: "13px",
            borderRadius: "12px",
            border: "none",
            background: loading
              ? "rgba(99,102,241,0.5)"
              : "linear-gradient(135deg, #3B82F6, #6366F1)",
            color: "white",
            fontSize: "14px",
            fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer",
            boxShadow: "0 4px 20px rgba(99,102,241,0.4)",
            transition: "opacity 0.2s",
          }}
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>

        <p
          style={{
            textAlign: "center",
            color: "rgba(255,255,255,0.28)",
            fontSize: "12px",
            marginTop: "20px",
            marginBottom: 0,
          }}
        >
          Esqueceu a senha?{" "}
          <span style={{ color: "#60a5fa", cursor: "pointer" }}>
            Recuperar acesso
          </span>
        </p>
      </div>

      <style>{`
        @keyframes floatCircle {
          from { transform: scale(1); opacity: 0.3; }
          to   { transform: scale(1.05); opacity: 0.1; }
        }
        input::placeholder { color: rgba(255,255,255,0.25); }
      `}</style>
    </div>
  );
};

export default LoginPage;
