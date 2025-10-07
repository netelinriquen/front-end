import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import Header from '../components/Header'

const Perfil = () => {
  const { user, logout } = useAuth()

  const handleDeleteAccount = async () => {
    if (confirm('Tem certeza que deseja excluir sua conta? Esta ação não pode ser desfeita.')) {
      try {
        await supabase
          .from('usuarios')
          .delete()
          .eq('id', user.id)
        
        logout()
        alert('Conta excluída com sucesso!')
      } catch (error) {
        alert('Erro ao excluir conta')
      }
    }
  }

  if (!user) {
    return (
      <>
        <Header />
        <main className="main-content" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Acesso negado</h2>
          <p>Você precisa estar logado para acessar esta página.</p>
          <Link to="/login" className="btn">Fazer Login</Link>
        </main>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="main-content" style={{ padding: '2rem' }}>
        <div className="form-container">
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#DC143C' }}>
            Meu Perfil
          </h2>

          <div className="card">
            <h3>Informações Pessoais</h3>
            <p><strong>Nome:</strong> {user.nome}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Telefone:</strong> {user.telefone}</p>
          </div>

          <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <Link to="/editar-perfil" className="btn">
              Editar Perfil
            </Link>
            <Link to="/meus-agendamentos" className="btn btn-secondary">
              Meus Agendamentos
            </Link>
          </div>

          <button 
            onClick={handleDeleteAccount}
            className="btn"
            style={{ 
              backgroundColor: '#ff4444', 
              marginTop: '2rem', 
              width: '100%' 
            }}
          >
            Excluir Conta
          </button>
        </div>
      </main>
    </>
  )
}

export default Perfil