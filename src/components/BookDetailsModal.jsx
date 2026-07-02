export default function BookDetailsModal({ book, onClose, onAddToCart }) {
  if (!book) {
    return null
  }

  const formatPrice = (value) =>
    value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    })

  const getFallbackCover = (title) =>
    `https://via.placeholder.com/420x600/1a0329/ffffff?text=${encodeURIComponent(
      title || 'Livro',
    )}`

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar detalhes">
          ×
        </button>

        <div className="modal-grid">
          <div className="modal-cover">
            <img src={book.image || getFallbackCover(book.title)} alt={`Capa do livro ${book.title}`} />
          </div>

          <div className="modal-body">
            <span className="tag-pill modal-tag">{book.category || 'Sem categoria'}</span>
            <h2>{book.title}</h2>
            <p className="book-author">{book.author}</p>
            <p className="modal-description">
              {book.description || 'Sem descrição disponível. Explore a história, gênero e autor do livro.'}
            </p>

            <div className="modal-meta">
              <div>
                <span>Preço</span>
                <strong>{formatPrice(book.price)}</strong>
              </div>
              <div>
                <span>Autor</span>
                <strong>{book.author}</strong>
              </div>
              <div>
                <span>Categoria</span>
                <strong>{book.category}</strong>
              </div>
              <div>
                <span>Ano</span>
                <strong>{book.year || '—'}</strong>
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" className="button-primary" onClick={() => onAddToCart(book)}>
                <span className="button-icon">🛒</span>
                Comprar agora
              </button>
              <button type="button" className="button-secondary outline" onClick={onClose}>
                Fechar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
