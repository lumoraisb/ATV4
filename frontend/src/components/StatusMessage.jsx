import './StatusMessage.css'

function StatusMessage({ title, description, buttonText, onButtonClick }) {
  return (
    <div className="status-message">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {buttonText && (
        <button type="button" className="status-message-btn" onClick={onButtonClick}>
          {buttonText}
        </button>
      )}
    </div>
  )
}

export default StatusMessage
