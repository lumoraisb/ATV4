export const STATS = [
  { key: 'hp', label: 'HP', color: '#f4a3b5' },
  { key: 'attack', label: 'Attack', color: '#f7b98b' },
  { key: 'defense', label: 'Defense', color: '#f3d98b' },
  { key: 'specialAttack', label: 'Special Attack', color: '#9ec9f0' },
  { key: 'specialDefense', label: 'Special Defense', color: '#a9dcb6' },
  { key: 'speed', label: 'Speed', color: '#c8b3ec' },
]

export const SORT_OPTIONS = [
  { value: 'id', label: 'Número' },
  { value: 'name', label: 'Nome' },
  { value: 'hp', label: 'HP' },
  { value: 'attack', label: 'Attack' },
  { value: 'defense', label: 'Defense' },
  { value: 'specialAttack', label: 'Special Attack' },
  { value: 'specialDefense', label: 'Special Defense' },
  { value: 'speed', label: 'Speed' },
  { value: 'total', label: 'Total' },
]

const TYPE_COLORS = {
  Normal: { light: '#efeae2', dark: '#8f8576' },
  Fire: { light: '#ffe1d2', dark: '#d9673a' },
  Water: { light: '#dcecff', dark: '#4a86d0' },
  Grass: { light: '#dff3dc', dark: '#4f9a4a' },
  Electric: { light: '#fff3c4', dark: '#c39a12' },
  Ice: { light: '#dcf5f6', dark: '#3c9ea3' },
  Fighting: { light: '#f8dcd8', dark: '#b54a3e' },
  Poison: { light: '#efdcf3', dark: '#9a52a8' },
  Ground: { light: '#f3e6cf', dark: '#a77d38' },
  Flying: { light: '#e5e4fb', dark: '#6c69c9' },
  Psychic: { light: '#ffdde9', dark: '#d24f7f' },
  Bug: { light: '#ecf3d3', dark: '#7f9a25' },
  Rock: { light: '#eee6d5', dark: '#93804f' },
  Ghost: { light: '#e5ddf2', dark: '#6f5a9e' },
  Dark: { light: '#e4dedb', dark: '#5e514b' },
  Dragon: { light: '#e0dcfb', dark: '#5c4bc9' },
  Steel: { light: '#e3e9ef', dark: '#5f7a91' },
  Typeless: { light: '#ece8ec', dark: '#7d727c' },
}

export function getTypeColors(type) {
  return TYPE_COLORS[type] ?? TYPE_COLORS.Typeless
}

export function getStatTotal(pokemon) {
  return STATS.reduce((total, stat) => total + (pokemon[stat.key] ?? 0), 0)
}

export function formatPokemonNumber(id) {
  return `#${String(id).padStart(3, '0')}`
}

export function sortPokemons(pokemons, sortBy) {
  const sorted = [...pokemons]


  if (sortBy === 'id') {
    return sorted.sort((a, b) => a.id - b.id)
  }

  if (sortBy === 'name') {
    return sorted.sort((a, b) => a.name.localeCompare(b.name))
  }

  if (sortBy === 'total') {
    return sorted.sort((a, b) => getStatTotal(b) - getStatTotal(a) || a.id - b.id)
  }

  return sorted.sort((a, b) => b[sortBy] - a[sortBy] || a.id - b.id)
}
