const API_URL = 'http://127.0.0.1:8000/api'

export const apiFetch = (endpoint, options = {}) => {
  const token = localStorage.getItem('studyBloomToken')

  const url = endpoint.startsWith('http')
  ? endpoint
  : `${API_URL}${endpoint}`

return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: token ? `Bearer ${token}` : '',
    },
  })
}

export default API_URL