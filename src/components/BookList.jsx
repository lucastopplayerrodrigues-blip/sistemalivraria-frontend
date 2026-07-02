import BookCard from './BookCard.jsx'
import Loading from './Loading.jsx'

export default function BookList({
  books = [],
  loading = false,
  emptyMessage = 'Nenhum livro encontrado.',
  onAddToCart,
  onShowDetails,
}) {
  if (loading) {
    return (
      <div className="book-grid">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="book-card book-card-skeleton">
            <div className="book-media skeleton" />
            <div className="book-content">
              <div className="skeleton-text skeleton-title" />
              <div className="skeleton-text skeleton-subtitle" />
              <div className="skeleton-text skeleton-paragraph" />
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!books || books.length === 0) {
    return (
      <div className="empty-state">
        <Loading message={emptyMessage} />
      </div>
    )
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onAddToCart={onAddToCart}
          onShowDetails={onShowDetails}
        />
      ))}
    </div>
  )
}
