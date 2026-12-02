import { useState } from 'react'
import { createPokemon, updatePokemon } from '../services/pokemonApi'
import { STATS, getTypeColors } from '../utils/pokemonData'
import AppModal from './AppModal'
import './PokemonForm.css'

const emptyPokemon = {
  id: '',
  name: '',
  types: [],
  hp: 50,
  attack: 50,
  defense: 50,
  specialAttack: 50,
  specialDefense: 50,
  speed: 50,
}

function PokemonForm({ pokemon, types, onClose, onSaved }) {
  const isEditing = pokemon !== null
  const [form, setForm] = useState(isEditing ? pokemon : emptyPokemon)
  const [errors, setErrors] = useState([])
  const [saving, setSaving] = useState(false)

  function handleChange(field, value) {
    setForm({ ...form, [field]: value })
  }

  function handleTypeClick(typeName) {
    if (form.types.includes(typeName)) {
      handleChange('types', form.types.filter((type) => type !== typeName))
    } else if (form.types.length < 2) {
      handleChange('types', [...form.types, typeName])
    }
  }

  async function handleSubmit(event) {
    event.preventDefault()

    if (!form.name.trim() || form.types.length === 0) {
      setErrors(['Preencha o nome e escolha pelo menos um tipo'])
      return
    }

    const data = {
      name: form.name,
      types: form.types,
      hp: Number(form.hp),
      attack: Number(form.attack),
      defense: Number(form.defense),
      specialAttack: Number(form.specialAttack),
      specialDefense: Number(form.specialDefense),
      speed: Number(form.speed),
    }

    if (!isEditing && form.id !== '') {
      data.id = Number(form.id)
    }

    setSaving(true)

    try {
      const saved = isEditing ? await updatePokemon(pokemon.id, data) : await createPokemon(data)
      onSaved(saved)
    } catch (err) {
      setErrors(err.errors && err.errors.length > 0 ? err.errors : [err.message])
      setSaving(false)
    }
  }

  return (
    <AppModal onClose={onClose}>
      <form className="pokemon-form" onSubmit={handleSubmit}>
        <h2>{isEditing ? 'Editar ' + pokemon.name : 'Novo Pokémon'}</h2>

        <div className="pokemon-form-row">
          <label className="pokemon-form-id">
            Número
            <input
              type="number"
              min="1"
              value={form.id}
              placeholder="Automático"
              disabled={isEditing}
              onChange={(event) => handleChange('id', event.target.value)}
            />
          </label>

          <label className="pokemon-form-name">
            Nome
            <input
              type="text"
              value={form.name}
              onChange={(event) => handleChange('name', event.target.value)}
            />
          </label>
        </div>

        <div>
          <p className="pokemon-form-label">Tipos (máximo 2)</p>
          <div className="pokemon-form-types">
            {types.map((type) => {
              const colors = getTypeColors(type.name)
              const selected = form.types.includes(type.name)

              return (
                <button
                  key={type.id}
                  type="button"
                  className="pokemon-form-type-btn"
                  style={{
                    borderColor: colors.light,
                    backgroundColor: selected ? colors.dark : '#fff',
                    color: selected ? '#fff' : colors.dark,
                  }}
                  onClick={() => handleTypeClick(type.name)}
                >
                  {type.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="pokemon-form-stats">
          {STATS.map((stat) => (
            <label key={stat.key}>
              {stat.label}
              <input
                type="number"
                min="1"
                max="255"
                value={form[stat.key]}
                onChange={(event) => handleChange(stat.key, event.target.value)}
              />
            </label>
          ))}
        </div>

        {errors.length > 0 && (
          <div className="pokemon-form-errors">
            {errors.map((error) => (
              <p key={error}>{error}</p>
            ))}
          </div>
        )}

        <div className="pokemon-form-actions">
          <button type="button" className="pokemon-form-cancel-btn" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="pokemon-form-save-btn" disabled={saving}>
            {saving ? 'Salvando...' : 'Salvar'}
          </button>
        </div>
      </form>
    </AppModal>
  )
}

export default PokemonForm
