import { getTypeColors } from '../utils/pokemonData'
import PokemonArtwork from './PokemonArtwork'
import './TrainerCard.css'

function TrainerCard({ trainer, onSelectPokemon }) {
  return (
    <div className="trainer-card">
      <h3>{trainer.name}</h3>
      <p className="trainer-card-badges">Insígnias: {trainer.badges}</p>

      <div className="trainer-card-team">
        {trainer.pokemons.map((pokemon, index) => (
          <button
            key={index}
            type="button"
            className="trainer-card-pokemon"
            style={{ backgroundColor: getTypeColors(pokemon.types[0]).light }}
            onClick={() => onSelectPokemon(pokemon.id)}
          >
            <PokemonArtwork id={pokemon.id} name={pokemon.name} size="small" />
            {pokemon.name}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TrainerCard
