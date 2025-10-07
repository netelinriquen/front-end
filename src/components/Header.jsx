import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const Header = () => {
  const { user, logout } = useAuth()

  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className="logo">InkFlow Studios</Link>
        <ul className="nav-links">
          <li><Link to="/">Início</Link></li>
          {user ? (
            <>
              <li><Link to="/agendamento">Agendar</Link></li>
              <li><Link to="/meus-agendamentos">Meus Agendamentos</Link></li>
              <li><Link to="/perfil">Perfil</Link></li>
              <li><button onClick={logout} className="btn">Sair</button></li>
            </>
          ) : (
            <li><Link to="/login">Login</Link></li>
          )}
        </ul>
      </nav>
    </header>
  )
}

export default Header