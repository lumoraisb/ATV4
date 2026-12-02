import { useEffect, useState } from 'react'
import AppToast from './components/AppToast'
import ConfirmDialog from './components/ConfirmDialog'
import PokedexHeader from './components/PokedexHeader'
import PokemonDetails from './components/PokemonDetails'
import PokemonForm from './components/PokemonForm'
import PokemonList from './components/PokemonList'
import SearchBar from './components/SearchBar'
import SortSelect from './components/SortSelect'
import StatusMessage from './components/StatusMessage'
import TrainersSection from './components/TrainersSection'
import TypeFilter from './components/TypeFilter'
import { useDebouncedValue } from './hooks/useDebouncedValue'
import { deletePokemon, listPokemons, listTrainers, listTypes } from './services/pokemonApi'
import { sortPokemons } from './utils/pokemonData'

function App() {
  const [activeTab, setActiveTab] = useState('pokedex')
  const [search, setSearch] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [sortBy, setSortBy] = useState('id')

  const [pokemons, setPokemons] = useState([])
  const [types, setTypes] = useState([])
  const [trainers, setTrainers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [selectedPokemonId, setSelectedPokemonId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editingPokemon, setEditingPokemon] = useState(null)
  const [pokemonToDelete, setPokemonToDelete] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [toast, setToast] = useState(null)
  const [updateCount, setUpdateCount] = useState(0)

  const debouncedSearch = useDebouncedValue(search, 300)

  useEffect(() => {
    listTypes().then(setTypes).catch(() => setTypes([]))
  }, [])

  useEffect(() => {
    listTrainers().then(setTrainers).catch(() => setTrainers([]))
  }, [updateCount])

  useEffect(() => {
    setLoading(true)

    listPokemons(debouncedSearch.trim(), selectedType)
      .then((data) => {
        setPokemons(data)
        setError('')
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [debouncedSearch, selectedType, updateCount])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  const sortedPokemons = sortPokemons(pokemons, sortBy)

  function openCreateForm() {
    setEditingPokemon(null)
    setShowForm(true)
  }

  function openEditForm(pokemon) {
    setEditingPokemon(pokemon)
    setShowForm(true)
  }

  function handleSaved(pokemon) {
    setToast({ message: editingPokemon ? 'Pokémon atualizado' : 'Pokémon cadastrado', type: 'success' })
    setShowForm(false)
    setEditingPokemon(null)
    setSelectedPokemonId(pokemon.id)
    setUpdateCount(updateCount + 1)
  }

  async function handleDelete() {
    setDeleting(true)

    try {
      await deletePokemon(pokemonToDelete.id)
      setToast({ message: 'Pokémon excluído', type: 'success' })
      setPokemonToDelete(null)
      setSelectedPokemonId(null)
      setUpdateCount(updateCount + 1)
    } catch (err) {
      setToast({ message: err.message, type: 'error' })
    }

    setDeleting(false)
  }

  function clearFilters() {
    setSearch('')
    setSelectedType('')
  }

  function renderPokemons() {
    if (error) {
      return (
        <StatusMessage
          title="Erro ao carregar os Pokémon"
          description={error}
          buttonText="Tentar novamente"
          onButtonClick={() => setUpdateCount(updateCount + 1)}
        />
      )
    }

    if (loading && pokemons.length === 0) {
      return <StatusMessage title="Carregando..." />
    }

    if (sortedPokemons.length === 0) {
      return (
        <StatusMessage
          title="Nenhum Pokémon encontrado"
          description="Tente pesquisar por outro nome, número ou tipo."
          buttonText="Limpar filtros"
          onButtonClick={clearFilters}
        />
      )
    }

    return <PokemonList pokemons={sortedPokemons} onSelect={setSelectedPokemonId} />
  }

  return (
    <div className="app">
      <PokedexHeader activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="main-container">
        {activeTab === 'pokedex' && (
          <>
            <div className="pokedex-toolbar">
              <SearchBar value={search} onChange={setSearch} />
              <SortSelect value={sortBy} onChange={setSortBy} />
              <button type="button" className="new-pokemon-btn" onClick={openCreateForm}>
                + Novo Pokémon
              </button>
            </div>

            <TypeFilter types={types} selectedType={selectedType} onSelect={setSelectedType} />

            {!error && <p className="results-count">{sortedPokemons.length} Pokémon</p>}

            {renderPokemons()}
          </>
        )}

        {activeTab === 'trainers' && (
          <TrainersSection trainers={trainers} onSelectPokemon={setSelectedPokemonId} />
        )}
      </main>

      <footer className="app-footer">
        Atividade 04 - Desenvolvimento e Integração de Aplicações Web
      </footer>

      {selectedPokemonId !== null && (
        <PokemonDetails
          pokemonId={selectedPokemonId}
          updateCount={updateCount}
          trainers={trainers}
          onClose={() => setSelectedPokemonId(null)}
          onEdit={openEditForm}
          onDelete={setPokemonToDelete}
        />
      )}

      {showForm && (
        <PokemonForm
          pokemon={editingPokemon}
          types={types}
          onClose={() => setShowForm(false)}
          onSaved={handleSaved}
        />
      )}

      {pokemonToDelete && (
        <ConfirmDialog
          title={'Excluir ' + pokemonToDelete.name + '?'}
          message="Essa ação não pode ser desfeita."
          deleting={deleting}
          onConfirm={handleDelete}
          onCancel={() => setPokemonToDelete(null)}
        />
      )}

      <AppToast toast={toast} />
    </div>
  )
}

export default App
