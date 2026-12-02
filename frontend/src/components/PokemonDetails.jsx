import { useEffect, useState } from 'react'
import { getPokemon } from '../services/pokemonApi'
import { STATS, formatPokemonNumber, getStatTotal, getTypeColors } from '../utils/pokemonData'
import AppModal from './AppModal'
import PokemonArtwork from './PokemonArtwork'
import StatBar from './StatBar'
import TypeBadge from './TypeBadge'
import './PokemonDetails.css'

function PokemonDetails({ pokemonId, updateCount, trainers, onClose, onEdit, onDelete }) {
  const [pokemon, setPokemon] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getPokemon(pokemonId)
      .then((data) => {
        setPokemon(data)
        setError('')
      })
      .catch((err) => setError(err.message))
  }, [pokemonId, updateCount])

  if (error) {
    return (
      <AppModal onClose={onClose}>
        <p className="pokemon-details-message">{error}</p>
      </AppModal>
    )
  }

  if (!pokemon || pokemon.id !== pokemonId) {
    return (
      <AppModal onClose={onClose}>
        <p className="pokemon-details-message">Carregando...</p>
      </AppModal>
    )
  }

  const owners = trainers.filter((trainer) => trainer.pokemons.some((p) => p.id === pokemon.id))
  const colors = getTypeColors(pokemon.types[0])

  return (
    <AppModal onClose={onClose}>
      <div className="pokemon-details-top" style={{ backgroundColor: colors.light }}>
        <PokemonArtwork id={pokemon.id} name={pokemon.name} size="large" />
        <div>
          <span className="pokemon-details-number" style={{ color: colors.dark }}>
            {formatPokemonNumber(pokemon.id)}
          </span>
          <h2 className="pokemon-details-name">{pokemon.name}</h2>
          <div className="pokemon-details-types">
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} white />
            ))}
          </div>
        </div>
      </div>

      <div className="pokemon-details-section">
        <h3>Atributos</h3>
        {STATS.map((stat) => (
          <StatBar key={stat.key} label={stat.label} value={pokemon[stat.key]} color={stat.color} />
        ))}
        <p className="pokemon-details-total">Total: {getStatTotal(pokemon)}</p>
      </div>

      <div className="pokemon-details-section">
        <h3>Treinadores</h3>
        {owners.length > 0 ? (
          <p>{owners.map((trainer) => trainer.name).join(', ')}</p>
        ) : (
          <p className="pokemon-details-empty">Nenhum treinador tem esse Pokémon.</p>
        )}
      </div>

      <div className="pokemon-details-actions">
        <button type="button" className="pokemon-details-delete-btn" onClick={() => onDelete(pokemon)}>
          Excluir
        </button>
        <button type="button" className="pokemon-details-edit-btn" onClick={() => onEdit(pokemon)}>
          Editar
        </button>
      </div>
    </AppModal>
  )
}

export default PokemonDetails
