import { formatPokemonNumber, getTypeColors } from '../utils/pokemonData'
import PokemonArtwork from './PokemonArtwork'
import TypeBadge from './TypeBadge'
import './PokemonCard.css'

function PokemonCard({ pokemon, onSelect }) {
  const colors = getTypeColors(pokemon.types[0])

  return (
    <div className="pokemon-card" onClick={() => onSelect(pokemon.id)}>
      <div className="pokemon-card-image" style={{ backgroundColor: colors.light }}>
        <span className="pokemon-card-number" style={{ color: colors.dark }}>
          {formatPokemonNumber(pokemon.id)}
        </span>
        <PokemonArtwork id={pokemon.id} name={pokemon.name} />
      </div>

      <div className="pokemon-card-info">
        <h3>{pokemon.name}</h3>

        <div className="pokemon-card-types">
          {pokemon.types.map((type) => (
            <TypeBadge key={type} type={type} />
          ))}
        </div>

        <div className="pokemon-card-stats">
          <span>HP <strong>{pokemon.hp}</strong></span>
          <span>ATK <strong>{pokemon.attack}</strong></span>
          <span>DEF <strong>{pokemon.defense}</strong></span>
          <span>SP.ATK <strong>{pokemon.specialAttack}</strong></span>
          <span>SP.DEF <strong>{pokemon.specialDefense}</strong></span>
          <span>SPD <strong>{pokemon.speed}</strong></span>
        </div>
      </div>
    </div>
  )
}

export default PokemonCard
