import axios from 'axios'
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const fetchTransactions = (params) => axios.get(`${API_BASE}/transactions`, { params }).then(r => r.data)
export const createTransaction = (payload) => axios.post(`${API_BASE}/transactions`, payload).then(r => r.data)
export const updateTransaction = (id, payload) => axios.put(`${API_BASE}/transactions/${id}`, payload).then(r => r.data)
export const deleteTransaction = (id) => axios.delete(`${API_BASE}/transactions/${id}`).then(r => r.data)
