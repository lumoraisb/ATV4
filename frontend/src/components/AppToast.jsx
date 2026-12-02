import './AppToast.css'

function AppToast({ toast }) {
  if (!toast) return null

  return <div className={'app-toast app-toast-' + toast.type}>{toast.message}</div>
}

export default AppToast
