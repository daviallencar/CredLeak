import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Equipe from './pages/Equipe'
import Scan from './pages/Scan'
import Resultado from './pages/Resultado'
import Plano from './pages/Plano'
import Relatorio from './pages/Relatorio'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/equipe" element={<Equipe />} />
        <Route path="/scan" element={<Scan />} />
        <Route path="/resultado" element={<Resultado />} />
        <Route path="/plano" element={<Plano />} />
        <Route path="/relatorio" element={<Relatorio />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
