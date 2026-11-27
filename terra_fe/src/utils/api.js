import axios from 'axios'

// Dev: để mặc định '/api/v1' (Vite proxy sang Spring Boot). Production: đặt VITE_API_BASE_URL trong .env
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' }
})

export const registerLead = (payload) => api.post('/leads/register', payload)

export default api
