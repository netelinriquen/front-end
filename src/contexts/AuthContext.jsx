import { createContext, useContext, useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { API_URL } from '../lib/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const userData = localStorage.getItem('inkflow_user')
    if (userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const login = async (email, senha) => {
    try {
      // Tenta usar API backend primeiro (produção)
      if (process.env.NODE_ENV === 'production') {
        const response = await fetch(`${API_URL}/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, senha })
        })
        
        if (response.ok) {
          const userData = await response.json()
          localStorage.setItem('inkflow_user', JSON.stringify(userData))
          setUser(userData)
          return userData
        }
      }
      
      // Fallback para Supabase direto
      const { data, error } = await supabase
        .from('usuarios')
        .select('*')
        .eq('email', email)
        .eq('senha', senha)
        .single()

      if (error || !data) {
        throw new Error('Email ou senha incorretos')
      }

      const userData = {
        id: data.id,
        nome: data.nome,
        email: data.email,
        telefone: data.telefone
      }

      localStorage.setItem('inkflow_user', JSON.stringify(userData))
      setUser(userData)
      return userData
    } catch (error) {
      throw error
    }
  }

  const register = async (nome, email, telefone, senha) => {
    try {
      // Tenta usar API backend primeiro (produção)
      if (process.env.NODE_ENV === 'production') {
        const response = await fetch(`${API_URL}/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ nome, email, telefone, senha })
        })
        
        if (response.ok) {
          const userData = await response.json()
          localStorage.setItem('inkflow_user', JSON.stringify(userData))
          setUser(userData)
          return userData
        }
      }
      
      // Fallback para Supabase direto
      const { data, error } = await supabase
        .from('usuarios')
        .insert([{ nome, email, telefone, senha }])
        .select()
        .single()

      if (error) {
        throw new Error('Erro ao criar conta')
      }

      const userData = {
        id: data.id,
        nome: data.nome,
        email: data.email,
        telefone: data.telefone
      }

      localStorage.setItem('inkflow_user', JSON.stringify(userData))
      setUser(userData)
      return userData
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem('inkflow_user')
    setUser(null)
  }

  const updateUser = (userData) => {
    localStorage.setItem('inkflow_user', JSON.stringify(userData))
    setUser(userData)
  }

  const value = {
    user,
    login,
    register,
    logout,
    updateUser,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}