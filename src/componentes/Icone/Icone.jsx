import {
  Globe, Smartphone, Workflow, Sparkles, LayoutDashboard, Plug, Database, Compass,
  ArrowUpRight, ArrowRight, MessageCircle, Menu, X, Mail,
} from 'lucide-react';

const ICONES = {
  Globe, Smartphone, Workflow, Sparkles, LayoutDashboard, Plug, Database, Compass,
  ArrowUpRight, ArrowRight, MessageCircle, Menu, X, Mail,
};

/** Ícone decorativo por nome (lucide-react). Para usar um novo ícone, importe e adicione ao mapa. */
export default function Icone({ nome, tamanho = 20, ...resto }) {
  const Componente = ICONES[nome];
  if (!Componente) return null;
  return <Componente size={tamanho} strokeWidth={1.5} aria-hidden="true" {...resto} />;
}
