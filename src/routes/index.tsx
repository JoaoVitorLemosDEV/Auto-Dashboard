import { Routes, Route } from "react-router-dom"
import Dashboard from "@/pages/dashboard/Dashboard"
import Projetos from "@/pages/projetos/Projetos"
import Configuracoes from "@/pages/configuracoes/Configuracoes"
import Ajuda from "@/pages/ajuda/Ajuda"

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/projetos" element={<Projetos />} />
      <Route path="/configuracoes" element={<Configuracoes />} />
      <Route path="/ajuda" element={<Ajuda />} />
    </Routes>
  )
}
