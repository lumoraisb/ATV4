import { SORT_OPTIONS } from '../utils/pokemonData'
import './SortSelect.css'

function SortSelect({ value, onChange }) {
  return (
    <select className="sort-select" value={value} onChange={(event) => onChange(event.target.value)}>
      {SORT_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          Ordenar por: {option.label}
        </option>
      ))}
    </select>
  )
}

export default SortSelect
