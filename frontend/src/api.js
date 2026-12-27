const API_URL = 'http://127.0.0.1:8000/api'

export const apiFetch = async (endpoint, options = {}) => {
  let token = localStorage.getItem('studyBloomToken')

  const url = endpoint.startsWith('http')
    ? endpoint
    : `${API_URL}${endpoint}`

  const makeRequest = (accessToken) => {
    const headers = {
      ...options.headers,
    }

    if (accessToken) {
      headers.Authorization = `Bearer ${accessToken}`
    }

    return fetch(url, {
      ...options,
      headers,
    })
  }

  let response = await makeRequest(token)

  if (response.status === 401) {
    const refresh = localStorage.getItem('studyBloomRefresh')

    if (!refresh) {
      localStorage.removeItem('studyBloomToken')
      window.location.reload()
      return response
    }

    const refreshResponse = await fetch(`${API_URL}/token/refresh/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refresh }),
    })

    if (refreshResponse.ok) {
      const data = await refreshResponse.json()

      token = data.access
      localStorage.setItem('studyBloomToken', token)

      response = await makeRequest(token)
    } else {
      localStorage.removeItem('studyBloomToken')
      localStorage.removeItem('studyBloomRefresh')
      window.location.reload()
    }
  }

  return response
}

export default API_URL