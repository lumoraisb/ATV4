import pokeball from '../assets/pokeball.svg'
import './PokedexHeader.css'

function PokedexHeader({ activeTab, onTabChange }) {
  return (
    <header className="app-header">
      <div className="app-header-content">
        <div className="app-header-title">
          <img src={pokeball} alt="" />
          <h1>Pokédex</h1>
        </div>

        <nav className="app-header-tabs">
          <button
            type="button"
            className={activeTab === 'pokedex' ? 'tab-btn tab-active' : 'tab-btn'}
            onClick={() => onTabChange('pokedex')}
          >
            Pokémon
          </button>
          <button
            type="button"
            className={activeTab === 'trainers' ? 'tab-btn tab-active' : 'tab-btn'}
            onClick={() => onTabChange('trainers')}
          >
            Treinadores
          </button>
        </nav>
      </div>
    </header>
  )
}

export default PokedexHeader
