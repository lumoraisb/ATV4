import { getTypeColors } from '../utils/pokemonData'
import './TypeBadge.css'

function TypeBadge({ type, white }) {
  const colors = getTypeColors(type)

  return (
    <span className="type-badge" style={{ backgroundColor: white ? '#fff' : colors.light, color: colors.dark }}>
      {type}
    </span>
  )
}

export default TypeBadge
