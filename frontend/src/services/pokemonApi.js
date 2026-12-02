const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

async function request(path, options = {}) {
  let response

  try {
    response = await fetch(API_URL + path, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
  } catch {
    throw new Error('Não foi possível conectar com a API. Verifique se o backend está rodando.')
  }

  if (response.status === 204) {
    return null
  }

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const error = new Error(data?.message || 'Erro ao acessar a API')
    error.errors = data?.errors || []
    throw error
  }

  return data
}

export function listPokemons(search, type) {
  const params = new URLSearchParams()
  if (search) params.append('search', search)
  if (type) params.append('type', type)
  return request('/pokemons?' + params.toString())
}

export function getPokemon(id) {
  return request('/pokemons/' + id)
}

export function createPokemon(pokemon) {
  return request('/pokemons', { method: 'POST', body: JSON.stringify(pokemon) })
}

export function updatePokemon(id, pokemon) {
  return request('/pokemons/' + id, { method: 'PUT', body: JSON.stringify(pokemon) })
}

export function deletePokemon(id) {
  return request('/pokemons/' + id, { method: 'DELETE' })
}

export function listTypes() {
  return request('/types')
}

export function listTrainers() {
  return request('/trainers')
}
