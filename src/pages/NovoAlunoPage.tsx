import React, { useState } from "react";
import { ArrowLeft, User, MapPin, Clipboard, Save, X } from "lucide-react";
import { useForm, Controller } from "react-hook-form";

interface NovoAlunoPageProps {
  onVoltar: () => void;
  onSalvar: (dados: NovoAlunoForm) => void;
}

export interface NovoAlunoForm {
  nome: string;
  email: string;
  telefone: string;
  cpf: string;
  dataNascimento: string;
  plano: string;
  dataInicio: string;
}

const initialForm: NovoAlunoForm = {
  nome: "",
  email: "",
  telefone: "",
  cpf: "",
  dataNascimento: "",
  plano: "",
  dataInicio: "",
};


interface FieldProps {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}

const Field: React.FC<FieldProps> = ({ label, required, children }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
    <label
      style={{
        fontSize: "12px",
        fontWeight: 600,
        color: "#475569",
        textTransform: "uppercase",
        letterSpacing: "0.04em",
      }}
    >
      {label} {required && <span style={{ color: "#ef4444" }}>*</span>}
    </label>
    {children}
  </div>
);

const inputStyle: React.CSSProperties = {
  padding: "10px 14px",
  borderRadius: "10px",
  border: "1px solid #e2e8f0",
  background: "#f8fafc",
  fontSize: "14px",
  color: "#0f172a",
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
  transition: "border-color 0.2s, box-shadow 0.2s",
};

const TextInput: React.FC<{
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}> = ({ value, onChange, placeholder, type = "text" }) => (
  <input
    type={type}
    value={value}
    placeholder={placeholder}
    onChange={(e) => onChange(e.target.value)}
    style={inputStyle}
    onFocus={(e) => {
      e.target.style.borderColor = "#3B82F6";
      e.target.style.boxShadow = "0 0 0 3px rgba(59,130,246,0.1)";
    }}
    onBlur={(e) => {
      e.target.style.borderColor = "#e2e8f0";
      e.target.style.boxShadow = "none";
    }}
  />
);

const NovoAlunoPage: React.FC<NovoAlunoPageProps> = ({
  onVoltar,
  onSalvar,
}) => {
  const [form, setForm] = useState<NovoAlunoForm>(initialForm);
  const [salvando, setSalvando] = useState(false);
  const [erros, setErros] = useState<Partial<NovoAlunoForm>>({});

  const set = (campo: keyof NovoAlunoForm) => (valor: string) => {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setErros((prev) => ({ ...prev, [campo]: "" }));
  };

  const validar = (): boolean => {
    const novosErros: Partial<NovoAlunoForm> = {};
    if (!form.nome.trim()) novosErros.nome = "Nome é obrigatório";
    if (!form.email.trim()) novosErros.email = "E-mail é obrigatório";
    if (!form.plano) novosErros.plano = "Selecione um plano";
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  };

  type FormCompleto = NovoAlunoForm & {
    cep: string;
    cidade: string;
  };

  const {
    control,
    handleSubmit,
    reset,
  } = useForm<FormCompleto>({
    defaultValues: {
      ...initialForm,
      cep: "",
      cidade: "",
    },
  });

  const handleSalvar = (data: FormCompleto) => {
    setSalvando(true);
    setTimeout(() => {
      setSalvando(false);
      onSalvar(data);
    }, 1000);
  };

  const handleLimpar = () => {
    reset();
  };

  const [openSection, setOpenSection] = useState<string>("dados");

  const Accordion: React.FC<{
    title: string;
    subtitle?: string;
    name: string;
    icon?: React.ReactNode;
    children: React.ReactNode;
  }> = ({ title, subtitle, name, icon, children }) => {
    const isOpen = openSection === name;

    return (
      <div style={{ borderBottom: "1px solid #f1f5f9" }}>
        <div
          onClick={() => setOpenSection(isOpen ? "" : name)}
          style={{
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            cursor: "pointer",
            background: isOpen
              ? "linear-gradient(135deg, #f8fafc, #f1f5f9)"
              : "#fff",
          }}
        >

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>

            {icon && (
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: "12px",
                  background: "linear-gradient(135deg, #3B82F6, #6366F1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {icon}
              </div>
            )}

            <div>
              <div
                style={{ fontSize: "15px", fontWeight: 600, color: "#0f172a" }}
              >
                {title}
              </div>
              {subtitle && (
                <div style={{ fontSize: "12px", color: "#94a3b8" }}>
                  {subtitle}
                </div>
              )}
            </div>
          </div>

          <div style={{ fontSize: "12px", color: "#64748b" }}>
            {isOpen ? "▲" : "▼"}
          </div>
        </div>

        {isOpen && <div style={{ padding: "28px" }}>{children}</div>}
      </div>
    );
  };

  return (
    <div
      style={{
        padding: "24px",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "14px",
          marginBottom: "28px",
        }}
      >
        <button
          onClick={onVoltar}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 36,
            height: 36,
            borderRadius: "10px",
            border: "1px solid #e2e8f0",
            background: "white",
            cursor: "pointer",
            color: "#64748b",
            boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          }}
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <h2
            style={{
              fontSize: "20px",
              fontWeight: 700,
              color: "#0f172a",
              margin: 0,
            }}
          >
            Novo Aluno
          </h2>
          <p style={{ color: "#64748b", fontSize: "13px", margin: "4px 0 0" }}>
            Preencha os dados para cadastrar
          </p>
        </div>
      </div>

      <div
        style={{
          background: "#ffffff",
          borderRadius: "20px",
          boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
          overflow: "hidden",
        }}
      >
        <Accordion
          title="Dados Pessoais"
          subtitle="Informações básicas do aluno"
          name="dados"
          icon={<User size={20} color="white" />}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <Field label="Nome Completo" required>
              <Controller
                name="nome"
                control={control}
                rules={{ required: true }}
                render={({ field }) => <TextInput {...field} />}
              />
            </Field>

            <Field label="Cpf" required>
              <Controller
                name="cpf"
                control={control}
                rules={{ required: true }}
                render={({ field }) => <TextInput {...field} />}
              />
            </Field>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <Field label="E-mail" required>
              <Controller
                name="email"
                control={control}
                rules={{ required: true }}
                render={({ field }) => <TextInput {...field} />}
              />
            </Field>

            <Field label="Telefone" required>
              <Controller
                name="telefone"
                control={control}
                rules={{ required: true }}
                render={({ field }) => <TextInput {...field} />}
              />
            </Field>
          </div>
        </Accordion>

        <Accordion
          title="Endereço"
          subtitle="Dados de localização"
          name="endereco"
          icon={<MapPin size={20} color="white" />}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <Field label="CEP">
              <Controller
                name="cep"
                control={control}
                render={({ field }) => <TextInput {...field} />}
              />
            </Field>

            <Field label="Cidade">
              <Controller
                name="cidade"
                control={control}
                render={({ field }) => <TextInput {...field} />}
              />
            </Field>
          </div>
        </Accordion>

        <Accordion
          title="Plano & Matrícula"
          subtitle="Informações do plano"
          name="plano"
          icon={<Clipboard size={20} color="white" />}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
            }}
          >
            <Field label="Plano" required>
              <Controller
                name="plano"
                control={control}
                rules={{ required: true }}
                render={({ field }) => (
                  <select {...field} style={inputStyle}>
                    <option value="">Selecione</option>
                    <option value="Mensal">Mensal</option>
                    <option value="Anual">Anual</option>
                  </select>
                )}
              />
            </Field>

            <Field label="Data de Início">
              <Controller
                name="dataInicio"
                control={control}
                render={({ field }) => (
                  <TextInput {...field} type="date" />
                )}
              />
            </Field>
          </div>
        </Accordion>

        <div
          style={{
            padding: "20px 28px",
            borderTop: "1px solid #f1f5f9",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: "10px",
            background: "#fafafa",
          }}
        >
          <button
            onClick={handleLimpar}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "10px 18px",
              borderRadius: "10px",
              border: "1px solid #e2e8f0",
              background: "white",
              color: "#64748b",
              fontSize: "13px",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            <X size={14} /> Limpar
          </button>

          <button
            onClick={handleSubmit(handleSalvar)}
            disabled={salvando}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              padding: "10px 22px",
              borderRadius: "10px",
              border: "none",
              background: salvando
                ? "rgba(99,102,241,0.5)"
                : "linear-gradient(135deg, #3B82F6, #6366F1)",
              color: "white",
              fontSize: "13px",
              fontWeight: 600,
              cursor: salvando ? "not-allowed" : "pointer",
              boxShadow: "0 4px 14px rgba(99,102,241,0.3)",
            }}
          >
            <Save size={14} />
            {salvando ? "Salvando..." : "Salvar Aluno"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NovoAlunoPage;
