export default function Loading({ message = 'Carregando...', size = 'md' }) {
  return (
    <div className={`loading-block loading-${size}`} role="status" aria-live="polite">
      <div className="spinner" />
      <p>{message}</p>
    </div>
  )
}
