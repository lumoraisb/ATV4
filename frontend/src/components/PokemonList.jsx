import PokemonCard from './PokemonCard'
import './PokemonList.css'

function PokemonList({ pokemons, onSelect }) {
  return (
    <div className="pokemon-list">
      {pokemons.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} onSelect={onSelect} />
      ))}
    </div>
  )
}

export default PokemonList
