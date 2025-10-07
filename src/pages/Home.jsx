import { Link } from 'react-router-dom'
import Header from '../components/Header'
import { useAuth } from '../contexts/AuthContext'

const Home = () => {
  const { user } = useAuth()

  return (
    <>
      <Header />
      <main className="main-content">
        <section className="hero">
          <div className="hero-content">
            <h1>InkFlow Studios</h1>
            <p>Transforme sua pele em arte com os melhores tatuadores</p>
            {user ? (
              <Link to="/agendamento" className="btn">Agendar Sessão</Link>
            ) : (
              <Link to="/login" className="btn">Começar Agora</Link>
            )}
          </div>
        </section>

        <section style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div className="card">
              <h3>Artistas Experientes</h3>
              <p>Nossa equipe possui anos de experiência em diversos estilos de tatuagem.</p>
            </div>
            <div className="card">
              <h3>Equipamentos Modernos</h3>
              <p>Utilizamos apenas equipamentos de última geração para garantir qualidade e segurança.</p>
            </div>
            <div className="card">
              <h3>Ambiente Seguro</h3>
              <p>Seguimos todos os protocolos de higiene e segurança para sua tranquilidade.</p>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default Home