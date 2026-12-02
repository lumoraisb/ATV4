import AppModal from './AppModal'
import './ConfirmDialog.css'

function ConfirmDialog({ title, message, deleting, onConfirm, onCancel }) {
  return (
    <AppModal onClose={onCancel} small>
      <div className="confirm-dialog">
        <h2>{title}</h2>
        <p>{message}</p>
        <div className="confirm-dialog-actions">
          <button type="button" className="confirm-dialog-cancel-btn" onClick={onCancel}>
            Cancelar
          </button>
          <button type="button" className="confirm-dialog-delete-btn" onClick={onConfirm} disabled={deleting}>
            {deleting ? 'Excluindo...' : 'Excluir'}
          </button>
        </div>
      </div>
    </AppModal>
  )
}

export default ConfirmDialog
