import axios from 'axios'

const API = axios.create({
    baseURL: '', // Proxied by Vite
})

API.interceptors.request.use((req) => {
    const token = localStorage.getItem('token')
    if (token) {
        req.headers.Authorization = `Bearer ${token}`
    }
    return req
})

API.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.clear() // Clear all to be safe
            if (window.location.pathname !== '/login') {
                window.location.replace('/login') // replace to prevent back button recursion
            }
        }
        return Promise.reject(error)
    }
)

export default API
