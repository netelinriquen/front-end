import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import Header from '../components/Header'

const Agendamento = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    data: '',
    horario: '',
    servico: '',
    descricao: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { error } = await supabase
        .from('agendamentos')
        .insert([{
          usuario_id: user.id,
          data: formData.data,
          horario: formData.horario,
          servico: formData.servico,
          descricao: formData.descricao,
          status: 'agendado'
        }])

      if (error) {
        throw new Error('Erro ao criar agendamento')
      }

      alert('Agendamento criado com sucesso!')
      navigate('/meus-agendamentos')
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
          <p>Você precisa estar logado para agendar.</p>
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
            Novo Agendamento
          </h2>

          {error && <div className="error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Data:</label>
              <input
                type="date"
                name="data"
                value={formData.data}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-group">
              <label>Horário:</label>
              <select
                name="horario"
                value={formData.horario}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um horário</option>
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
                <option value="17:00">17:00</option>
              </select>
            </div>

            <div className="form-group">
              <label>Serviço:</label>
              <select
                name="servico"
                value={formData.servico}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um serviço</option>
                <option value="Tatuagem Pequena">Tatuagem Pequena</option>
                <option value="Tatuagem Média">Tatuagem Média</option>
                <option value="Tatuagem Grande">Tatuagem Grande</option>
                <option value="Retoque">Retoque</option>
                <option value="Consulta">Consulta</option>
              </select>
            </div>

            <div className="form-group">
              <label>Descrição:</label>
              <textarea
                name="descricao"
                value={formData.descricao}
                onChange={handleChange}
                rows="4"
                placeholder="Descreva sua ideia de tatuagem..."
              />
            </div>

            <button type="submit" className="btn" disabled={loading}>
              {loading ? 'Agendando...' : 'Agendar'}
            </button>
          </form>
        </div>
      </main>
    </>
  )
}

export default Agendamento