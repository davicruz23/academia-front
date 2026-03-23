import type { Aluno, RevenueData, InadimplentesData, PlanoData } from "../types";

export const revenueData: RevenueData[] = [
  { mes: "Out", receita: 12400, meta: 13000 },
  { mes: "Nov", receita: 13800, meta: 13000 },
  { mes: "Dez", receita: 11200, meta: 13000 },
  { mes: "Jan", receita: 15600, meta: 14000 },
  { mes: "Fev", receita: 14200, meta: 14000 },
  { mes: "Mar", receita: 16800, meta: 15000 },
];

export const inadimplentesData: InadimplentesData[] = [
  { mes: "Out", inadimplentes: 18 },
  { mes: "Nov", inadimplentes: 22 },
  { mes: "Dez", inadimplentes: 30 },
  { mes: "Jan", inadimplentes: 25 },
  { mes: "Fev", inadimplentes: 19 },
  { mes: "Mar", inadimplentes: 14 },
];

export const planosData: PlanoData[] = [
  { name: "Mensal",      value: 38, color: "#3B82F6" },
  { name: "Trimestral",  value: 27, color: "#6366F1" },
  { name: "Semestral",   value: 20, color: "#0EA5E9" },
  { name: "Anual",       value: 15, color: "#38BDF8" },
];

export const alunosRecentes: Aluno[] = [
  { id: 1, nome: "Ana Beatriz Silva",    plano: "Mensal",     status: "ativo",        venc: "30/03/2026" },
  { id: 2, nome: "Carlos Eduardo Melo",  plano: "Semestral",  status: "ativo",        venc: "15/07/2026" },
  { id: 3, nome: "Fernanda Costa",       plano: "Mensal",     status: "inadimplente", venc: "05/03/2026" },
  { id: 4, nome: "Rafael Souza",         plano: "Anual",      status: "ativo",        venc: "01/12/2026" },
  { id: 5, nome: "Juliana Pereira",      plano: "Trimestral", status: "inadimplente", venc: "10/03/2026" },
];
