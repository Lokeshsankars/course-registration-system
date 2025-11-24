// src/api/api.js
import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
})

// authHeaderProvider: function that returns "Basic YWFhOmJiYg==" or null
let authHeaderProvider = null
export const setAuthHeaderProvider = (fn) => { authHeaderProvider = fn }

api.interceptors.request.use(config => {
  const auth = authHeaderProvider ? authHeaderProvider() : null
  if (auth) {
    config.headers = config.headers || {}
    config.headers['Authorization'] = auth
  }
  return config
}, err => Promise.reject(err))

export default api
