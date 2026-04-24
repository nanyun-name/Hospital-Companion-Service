import axios from 'axios'

const request = axios.create({
  baseURL: 'http://localhost:3001/api',
  timeout: 10000
})

request.interceptors.request.use(
  config => {
    const token = localStorage.getItem('userToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error)
)

request.interceptors.response.use(
  response => response.data,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('userToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export const authApi = {
  login: (data) => request.post('/auth/login', data),
  register: (data) => request.post('/auth/register', data),
  verify: () => request.get('/auth/verify')
}

export const hospitalApi = {
  list: (params) => request.get('/hospitals', { params }),
  detail: (id) => request.get(`/hospitals/${id}`)
}

export const serviceApi = {
  list: (params) => request.get('/services', { params }),
  detail: (id) => request.get(`/services/${id}`)
}

export const companionApi = {
  list: (params) => request.get('/companions', { params }),
  detail: (id) => request.get(`/companions/${id}`)
}

export const orderApi = {
  create: (data) => request.post('/orders', data),
  list: (params) => request.get('/orders', { params }),
  detail: (id) => request.get(`/orders/${id}`),
  updateStatus: (id, data) => request.put(`/orders/${id}/status`, data),
  pay: (id) => request.put(`/orders/${id}/pay`)
}

export const userApi = {
  profile: () => request.get('/users/profile'),
  update: (data) => request.put('/users/profile', data),
  changePassword: (data) => request.put('/users/password', data)
}