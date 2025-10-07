import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import Home from './pages/Home'
import Login from './pages/Login'
import Perfil from './pages/Perfil'
import EditarPerfil from './pages/EditarPerfil'
import MeusAgendamentos from './pages/MeusAgendamentos'
import Agendamento from './pages/Agendamento'
import './App.css'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/editar-perfil" element={<EditarPerfil />} />
          <Route path="/meus-agendamentos" element={<MeusAgendamentos />} />
          <Route path="/agendamento" element={<Agendamento />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App