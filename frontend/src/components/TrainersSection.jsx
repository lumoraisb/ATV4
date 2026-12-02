import TrainerCard from './TrainerCard'
import './TrainersSection.css'

function TrainersSection({ trainers, onSelectPokemon }) {
  return (
    <section>
      <h2 className="trainers-title">Treinadores</h2>

      {trainers.length === 0 ? (
        <p className="trainers-empty">Nenhum treinador encontrado.</p>
      ) : (
        <div className="trainers-grid">
          {trainers.map((trainer) => (
            <TrainerCard key={trainer.id} trainer={trainer} onSelectPokemon={onSelectPokemon} />
          ))}
        </div>
      )}
    </section>
  )
}

export default TrainersSection
