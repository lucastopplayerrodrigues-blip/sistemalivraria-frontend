import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { getAutores, getLivros, normalizeLivro } from '../services/livrariaService.js'
import Banner from '../components/Banner.jsx'
import BookCard from '../components/BookCard.jsx'
import Button from '../components/Button.jsx'

export default function Home() {
  const navigate = useNavigate()
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [authorCount, setAuthorCount] = useState(0)
  const { addToCart } = useCart()

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      setError('')

      try {
        const livrosResponse = await getLivros()
        const normalizedBooks = livrosResponse.data.map(normalizeLivro)
        setBooks(normalizedBooks)

        try {
          const autoresResponse = await getAutores()
          setAuthorCount(
            Array.isArray(autoresResponse.data)
              ? autoresResponse.data.length
              : new Set(normalizedBooks.map((book) => book.author)).size,
          )
        } catch {
          setAuthorCount(new Set(normalizedBooks.map((book) => book.author)).size)
        }
      } catch {
        setError('Não foi possível carregar os livros agora. Verifique sua conexão e tente novamente.')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const featuredBooks = useMemo(() => books.slice(0, 4), [books])
  const newReleases = useMemo(
    () => [...books].sort((a, b) => Number(b.year || 0) - Number(a.year || 0)).slice(0, 4),
    [books],
  )
  const bestSellers = useMemo(
    () => (books.length > 8 ? books.slice(4, 8) : books.slice(0, 4)),
    [books],
  )
  const promotions = useMemo(() => books.filter((_, index) => index % 2 === 0).slice(0, 4), [books])
  const categories = useMemo(
    () => [...new Set(books.map((book) => book.category || 'Diversos'))].slice(0, 8),
    [books],
  )

  return (
    <main className="page-shell">
      <Banner totalBooks={books.length} totalAuthors={authorCount} />

      <section className="section-block section-intro">
        <div className="section-copy">
          <p className="eyebrow">Bem-vindo à Livraria Aura</p>
          <h2>Uma loja virtual de livros com visual elegante e navegação inspirada em grandes e-commerces.</h2>
          <p>
            Explore os destaques, lançamentos, best sellers e promoções com o mesmo cuidado de uma livraria profissional.
          </p>
        </div>
        <div className="hero-actions">
          <Button variant="primary" onClick={() => navigate('/livros')}>
            Ver catálogo completo
          </Button>
          <Button variant="secondary" outline onClick={() => navigate('/autores')}>
            Conhecer autores
          </Button>
        </div>
      </section>

      {error && <div className="alert alert-error">{error}</div>}

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Em destaque</p>
            <h2>Seleção premium do mês</h2>
          </div>
          <p>Os melhores títulos para quem busca leitura com qualidade e visual de loja moderna.</p>
        </div>
        <div className="card-grid">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="book-card book-card-skeleton" />
              ))
            : featuredBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onAddToCart={addToCart}
                  onShowDetails={() => navigate(`/livros/${book.id}`)}
                />
              ))}
        </div>
      </section>

      <section className="section-block section-alt">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Lançamentos</p>
            <h2>Novidades que chegam primeiro à sua estante</h2>
          </div>
          <p>Os títulos mais recentes, escolhidos para renovar sua coleção com estilo.</p>
        </div>
        <div className="card-grid">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="book-card book-card-skeleton" />
              ))
            : newReleases.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onAddToCart={addToCart}
                  onShowDetails={() => navigate(`/livros/${book.id}`)}
                />
              ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Mais vendidos</p>
            <h2>Os títulos favoritos dos leitores</h2>
          </div>
          <p>Descubra os livros que estão em alta e encantam quem já comprou na livraria.</p>
        </div>
        <div className="card-grid">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="book-card book-card-skeleton" />
              ))
            : bestSellers.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  onAddToCart={addToCart}
                  onShowDetails={() => navigate(`/livros/${book.id}`)}
                />
              ))}
        </div>
      </section>

      <section className="section-block section-alt">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Promoções</p>
            <h2>Ofertas com preço especial</h2>
          </div>
          <p>Selecione livros em promoção e aproveite descontos com apresentação sofisticada.</p>
        </div>
        <div className="promotions-grid">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="promo-card promo-card-skeleton" />
              ))
            : promotions.map((book) => (
                <article key={book.id} className="promo-card">
                  <div className="promo-image">
                    <img src={book.image} alt={`Promoção ${book.title}`} />
                  </div>
                  <div className="promo-copy">
                    <span className="eyebrow">Oferta</span>
                    <h3>{book.title}</h3>
                    <p>{book.author}</p>
                    <strong>{book.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</strong>
                    <Button variant="secondary" outline onClick={() => navigate(`/livros/${book.id}`)}>
                      Ver detalhes
                    </Button>
                  </div>
                </article>
              ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Categorias</p>
            <h2>Encontre livros por tema</h2>
          </div>
          <p>Explore categorias populares para encontrar o gênero perfeito para sua leitura.</p>
        </div>
        <div className="category-pill-grid">
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
                <span key={index} className="category-pill category-skeleton" />
              ))
            : categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="category-pill"
                  onClick={() => navigate('/livros')}
                >
                  {category}
                </button>
              ))}
        </div>
      </section>
    </main>
  )
}
