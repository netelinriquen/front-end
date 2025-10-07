import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import Header from '../components/Header'

const MeusAgendamentos = () => {
  const { user } = useAuth()
  const [agendamentos, setAgendamentos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchAgendamentos()
    }
  }, [user])

  const fetchAgendamentos = async () => {
    try {
      const { data, error } = await supabase
        .from('agendamentos')
        .select('*')
        .eq('usuario_id', user.id)
        .order('data', { ascending: true })

      if (error) {
        throw error
      }

      setAgendamentos(data || [])
    } catch (error) {
      console.error('Erro ao buscar agendamentos:', error)
    } finally {
      setLoading(false)
    }
  }

  const cancelarAgendamento = async (id) => {
    if (confirm('Tem certeza que deseja cancelar este agendamento?')) {
      try {
        const { error } = await supabase
          .from('agendamentos')
          .update({ status: 'cancelado' })
          .eq('id', id)

        if (error) {
          throw error
        }

        fetchAgendamentos()
        alert('Agendamento cancelado com sucesso!')
      } catch (error) {
        alert('Erro ao cancelar agendamento')
      }
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString + 'T00:00:00').toLocaleDateString('pt-BR')
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'agendado': return '#44ff44'
      case 'cancelado': return '#ff4444'
      case 'concluido': return '#4444ff'
      default: return '#ffffff'
    }
  }

  if (!user) {
    return (
      <>
        <Header />
        <main className="main-content" style={{ padding: '2rem', textAlign: 'center' }}>
          <h2>Acesso negado</h2>
          <p>Você precisa estar logado para ver seus agendamentos.</p>
        </main>
      </>
    )
  }

  if (loading) {
    return (
      <>
        <Header />
        <main className="main-content">
          <div className="loading">Carregando agendamentos...</div>
        </main>
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="main-content" style={{ padding: '2rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#DC143C' }}>
            Meus Agendamentos
          </h2>

          {agendamentos.length === 0 ? (
            <div className="card" style={{ textAlign: 'center' }}>
              <p>Você ainda não possui agendamentos.</p>
            </div>
          ) : (
            agendamentos.map((agendamento) => (
              <div key={agendamento.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <h3>{agendamento.servico}</h3>
                    <p><strong>Data:</strong> {formatDate(agendamento.data)}</p>
                    <p><strong>Horário:</strong> {agendamento.horario}</p>
                    {agendamento.descricao && (
                      <p><strong>Descrição:</strong> {agendamento.descricao}</p>
                    )}
                    <p>
                      <strong>Status:</strong> 
                      <span style={{ color: getStatusColor(agendamento.status), marginLeft: '0.5rem' }}>
                        {agendamento.status.charAt(0).toUpperCase() + agendamento.status.slice(1)}
                      </span>
                    </p>
                  </div>
                  {agendamento.status === 'agendado' && (
                    <button 
                      onClick={() => cancelarAgendamento(agendamento.id)}
                      className="btn"
                      style={{ backgroundColor: '#ff4444' }}
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </>
  )
}

export default MeusAgendamentos