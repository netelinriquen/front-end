import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import Header from '../components/Header'

const EditarPerfil = () => {
  const { user, updateUser } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    nome: user?.nome || '',
    email: user?.email || '',
    telefone: user?.telefone || '',
    senha: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const updateData = {
        nome: formData.nome,
        email: formData.email,
        telefone: formData.telefone
      }

      if (formData.senha) {
        updateData.senha = formData.senha
      }

      const { data, error } = await supabase
        .from('usuarios')
        .update(updateData)
        .eq('id', user.id)
        .select()
        .single()

      if (error) {
        throw new Error('Erro ao atualizar perfil')
      }

      const userData = {
        id: data.id,
        nome: data.nome,
        email: data.email,
        telefone: data.telefone
      }

      updateUser(userData)
      navigate('/perfil')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  if (!user) {
    return (
      <>
        <Header />
        <main className="main-content" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Acesso negado</h2>
          <p>Você precisa estar logado para acessar esta página.</p>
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
            Editar Perfil
          </h2>

          {error && <div className="error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nome:</label>
              <input
                type="text"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Telefone:</label>
              <input
                type="tel"
                name="telefone"
                value={formData.telefone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Nova Senha (deixe em branco para manter a atual):</label>
              <input
                type="password"
                name="senha"
                value={formData.senha}
                onChange={handleChange}
              />
            </div>

            <div style={{ display: 'flex', gap: '1rem' }}>
              <button type="submit" className="btn" disabled={loading}>
                {loading ? 'Salvando...' : 'Salvar'}
              </button>
              <button 
                type="button" 
                className="btn btn-secondary"
                onClick={() => navigate('/perfil')}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </main>
    </>
  )
}

export default EditarPerfil