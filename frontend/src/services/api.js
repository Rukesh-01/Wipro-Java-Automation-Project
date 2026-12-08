import axios from 'axios'
export const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080'
const api = axios.create({ baseURL: BASE_URL, timeout: 5000 })
export const getSystemStatus = () => api.get('/api/system/status').then(r => r.data)
export default api
