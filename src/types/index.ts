import React from "react";

export interface Aluno {
  id: number;
  nome: string;
  plano: "Mensal" | "Trimestral" | "Semestral" | "Anual";
  status: "ativo" | "inadimplente";
  venc: string;
}

export interface RevenueData {
  mes: string;
  receita: number;
  meta: number;
}

export interface InadimplentesData {
  mes: string;
  inadimplentes: number;
}

export interface PlanoData {
  name: string;
  value: number;
  color: string;
}

export interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
  sub?: string;
  color: string;
  trend?: number;
}

export interface SidebarProps {
  sideOpen: boolean;
  setSideOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeMenu: string;
  setActiveMenu: (id: string) => void;
  mobileOpen: boolean;
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface TopbarProps {
  setMobileOpen: React.Dispatch<React.SetStateAction<boolean>>;
}
