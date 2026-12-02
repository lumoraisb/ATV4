import { useState } from 'react'
import pokeball from '../assets/pokeball.svg'
import './PokemonArtwork.css'

function PokemonArtwork({ id, name, size = 'medium' }) {
  const [imageError, setImageError] = useState(false)
  const hasImage = id >= 1 && id <= 151 && !imageError
  const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`

  return (
    <div className={'pokemon-artwork pokemon-artwork-' + size}>
      {hasImage ? (
        <img src={imageUrl} alt={name} loading="lazy" onError={() => setImageError(true)} />
      ) : (
        <img src={pokeball} alt={name} className="pokemon-artwork-pokeball" />
      )}
    </div>
  )
}

export default PokemonArtwork
