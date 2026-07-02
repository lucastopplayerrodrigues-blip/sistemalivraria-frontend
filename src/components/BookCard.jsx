import { memo } from 'react'
import { FiStar, FiShoppingCart, FiEye } from 'react-icons/fi'

function BookCard({ book, onAddToCart, onShowDetails }) {
  const formatPrice = (value) =>
    value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    })

  const getFallbackCover = (title) =>
    `https://via.placeholder.com/420x600/1E3A8A/ffffff?text=${encodeURIComponent(
      title || 'Livro',
    )}`

  const rating = book.rating ?? 4.8

  return (
    <article className="book-card">
      <div className="book-media">
        <div className="book-image-frame">
          <img
            src={book.image || getFallbackCover(book.title)}
            alt={`Capa do livro ${book.title}`}
            onError={(event) => {
              event.currentTarget.src = getFallbackCover(book.title)
            }}
          />
        </div>
        <span className="tag-pill">{book.category || 'Sem categoria'}</span>
      </div>

      <div className="book-content">
        <div className="book-copy">
          <p className="book-label">{book.author}</p>
          <h3>{book.title}</h3>
          <p className="book-author">{book.category || 'Categoria'}</p>
        </div>

        <div className="rating-row">
          <span className="stars">{Array.from({ length: 5 }).map((_, index) => (
            <FiStar key={index} />
          ))}</span>
          <strong>{rating.toFixed(1)}</strong>
        </div>

        <div className="book-details-foot">
          <strong className="book-price">{formatPrice(book.price)}</strong>
          <div className="book-actions">
            <button
              type="button"
              className="button button-primary"
              onClick={() => onAddToCart?.(book)}
            >
              <FiShoppingCart /> Comprar agora
            </button>
            <button
              type="button"
              className="button button-secondary outline"
              onClick={() => onAddToCart?.(book)}
            >
              Adicionar ao carrinho
            </button>
            <button
              type="button"
              className="button button-secondary outline"
              onClick={() => onShowDetails?.(book)}
            >
              <FiEye /> Ver detalhes
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

export default memo(BookCard)
