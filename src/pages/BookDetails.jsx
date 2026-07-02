import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FiShoppingCart, FiArrowLeft } from 'react-icons/fi'
import { getLivros, normalizeLivro } from '../services/livrariaService.js'
import { useCart } from '../context/CartContext.jsx'
import Loading from '../components/Loading.jsx'
import Button from '../components/Button.jsx'

export default function BookDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [book, setBook] = useState(null)
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadBook = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await getLivros()
        const normalizedBooks = response.data.map(normalizeLivro)
        setBooks(normalizedBooks)
        const selected = normalizedBooks.find((item) => String(item.id) === String(id))
        setBook(selected ?? null)
        if (!selected) {
          setError('Livro não encontrado. Verifique o catálogo e tente novamente.')
        }
      } catch {
        setError('Falha ao carregar os detalhes do livro. Tente novamente.')
      } finally {
        setLoading(false)
      }
    }

    loadBook()
  }, [id])

  const relatedBooks = useMemo(() => {
    if (!book) return []
    return books
      .filter((item) => item.id !== book.id && item.category === book.category)
      .slice(0, 4)
  }, [book, books])

  const formatPrice = (value) =>
    value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    })

  if (loading) {
    return (
      <main className="page-shell page-shell-large">
        <Loading message="Carregando detalhes do livro..." />
      </main>
    )
  }

  if (error) {
    return (
      <main className="page-shell page-shell-large">
        <div className="alert alert-error">{error}</div>
        <Button variant="secondary" outline onClick={() => navigate('/livros')}>
          Voltar ao catálogo
        </Button>
      </main>
    )
  }

  return (
    <main className="page-shell page-shell-large">
      <section className="book-detail-panel">
        <div className="detail-cover">
          <img src={book.image} alt={`Capa de ${book.title}`} />
        </div>

        <div className="detail-summary">
          <span className="tag-pill">{book.category}</span>
          <Button variant="secondary" outline size="sm" onClick={() => navigate('/livros')}>
            <FiArrowLeft /> Voltar ao catálogo
          </Button>
          <h1>{book.title}</h1>
          <p className="book-author">{book.author}</p>
          <div className="rating-row">
            <span className="stars">★★★★★</span>
            <strong>4,8</strong>
          </div>
          <p className="detail-description">
            {book.description || 'Descrição ainda não disponível para este livro. Explore a história e a categoria.'}
          </p>

          <div className="detail-meta-grid">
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

          <div className="detail-actions">
            <Button variant="primary" onClick={() => addToCart(book)}>
              <FiShoppingCart /> Comprar agora
            </Button>
            <Button variant="secondary" outline onClick={() => addToCart(book)}>
              Adicionar ao carrinho
            </Button>
          </div>
        </div>
      </section>

      {relatedBooks.length > 0 && (
        <section className="related-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Recomendados</p>
              <h2>Livros relacionados</h2>
            </div>
            <p>Veja outros títulos desta categoria que combinam com seu momento de leitura.</p>
          </div>
          <div className="related-list">
            {relatedBooks.map((item) => (
              <button
                key={item.id}
                type="button"
                className="related-card"
                onClick={() => navigate(`/livros/${item.id}`)}
              >
                <img src={item.image} alt={item.title} />
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.author}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
