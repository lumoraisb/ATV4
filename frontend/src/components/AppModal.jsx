import { useEffect } from 'react'
import './AppModal.css'

function AppModal({ onClose, small, children }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={small ? 'modal modal-small' : 'modal'} onClick={(event) => event.stopPropagation()}>
        <button type="button" className="modal-close-btn" onClick={onClose}>
          ✕
        </button>
        {children}
      </div>
    </div>
  )
}

export default AppModal
