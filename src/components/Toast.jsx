export default function Toast({ message, type = 'info', onClose }) {
  if (!message) {
    return null
  }

  return (
    <div className={`toast toast-${type}`} role="status">
      <div className="toast-body">
        <strong>{type === 'success' ? 'Sucesso' : type === 'error' ? 'Erro' : 'Info'}</strong>
        <p>{message}</p>
      </div>
      <button type="button" className="toast-close" onClick={onClose} aria-label="Fechar mensagem">
        ×
      </button>
    </div>
  )
}
