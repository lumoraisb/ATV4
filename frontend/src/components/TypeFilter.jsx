import { getTypeColors } from '../utils/pokemonData'
import './TypeFilter.css'

function TypeFilter({ types, selectedType, onSelect }) {
  return (
    <div className="type-filter">
      <button
        type="button"
        className={selectedType === '' ? 'type-filter-btn type-filter-all-active' : 'type-filter-btn'}
        onClick={() => onSelect('')}
      >
        Todos
      </button>

      {types.map((type) => {
        const colors = getTypeColors(type.name)
        const isActive = selectedType === type.name

        return (
          <button
            key={type.id}
            type="button"
            className="type-filter-btn"
            style={{
              borderColor: colors.light,
              backgroundColor: isActive ? colors.dark : '#fff',
              color: isActive ? '#fff' : colors.dark,
            }}
            onClick={() => onSelect(isActive ? '' : type.name)}
          >
            {type.name}
          </button>
        )
      })}
    </div>
  )
}

export default TypeFilter
