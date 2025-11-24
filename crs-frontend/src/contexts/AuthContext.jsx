// src/contexts/AuthContext.jsx
import React, { createContext, useState, useEffect } from 'react'
import api, { setAuthHeaderProvider } from '../api/api'

export const AuthContext = createContext()

const STORAGE_KEY = 'crs_auth'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // { username }
  const [credentials, setCredentials] = useState(null) // { username, password }

  useEffect(() => {
    // load from localStorage
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      try {
        const parsed = JSON.parse(raw)
        setCredentials(parsed)
        setUser({ username: parsed.username })
      } catch (e) {
        localStorage.removeItem(STORAGE_KEY)
      }
    }
  }, [])

  // Provide auth header provider to api
  useEffect(() => {
    setAuthHeaderProvider(() => {
      if (!credentials) return null
      const token = btoa(`${credentials.username}:${credentials.password}`)
      return `Basic ${token}`
    })
  }, [credentials])

  const login = async (username, password) => {
    const creds = { username, password }
    setCredentials(creds)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(creds))
    try {
      const res = await api.get('/me')
      if (res?.data?.username) {
        setUser({ username: res.data.username })
        return { ok: true }
      } else {
        logout()
        return { ok: false, error: 'Authentication failed' }
      }
    } catch (err) {
      logout()
      const msg = err.response?.status === 401 ? 'Invalid credentials' : (err.message || 'Login error')
      return { ok: false, error: msg }
    }
  }

  const logout = () => {
    setUser(null)
    setCredentials(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <AuthContext.Provider value={{ user, credentials, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
