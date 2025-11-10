import React, { createContext, useContext, useEffect, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // load user from localStorage if token exists
    const token = localStorage.getItem('token')
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      // fetch profile
      api.get('/api/auth/profile')
        .then(res => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('token')
          setUser(null)
        })
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }

    // If a global toast registrar was set by ToastProvider, register a helper
    if (window && window.__registerAddToast && typeof window.__registerAddToast === 'function') {
      window.__registerAddToast((msg, type) => {
        // if auth context wants to trigger toasts it can call window.__addToast
        if (window.__addToast) window.__addToast(msg, type)
      })
    }
  }, [])

  const signup = async (payload) => {
    const res = await api.post('/api/auth/register', payload)
    const { token, ...userData } = res.data
    localStorage.setItem('token', token)
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setUser(userData)
    return res.data
  }

  const login = async (payload) => {
    const res = await api.post('/api/auth/login', payload)
    const { token, ...userData } = res.data
    localStorage.setItem('token', token)
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    setUser(userData)
    return res.data
  }

  const logout = () => {
    localStorage.removeItem('token')
    delete api.defaults.headers.common['Authorization']
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)

export default AuthContext
