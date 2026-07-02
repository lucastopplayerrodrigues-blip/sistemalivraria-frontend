import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { getLivros, normalizeLivro } from '../services/livrariaService.js'
import BookList from '../components/BookList.jsx'
import SearchBar from '../components/SearchBar.jsx'
import CategoryFilter from '../components/CategoryFilter.jsx'
import Button from '../components/Button.jsx'

const sortOptions = [
  { value: 'default', label: 'Ordenar por padrão' },
  { value: 'priceAsc', label: 'Menor preço' },
  { value: 'priceDesc', label: 'Maior preço' },
  { value: 'nameAsc', label: 'A → Z' },
  { value: 'nameDesc', label: 'Z → A' },
]

const priceRanges = [
  { value: 'all', label: 'Todas as faixas' },
  { value: '0-49', label: 'Até R$50' },
  { value: '50-99', label: 'R$50 - R$100' },
  { value: '100', label: 'Acima de R$100' },
]

export default function Books() {
  const [books, setBooks] = useState([])
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todos')
  const [priceRange, setPriceRange] = useState('all')
  const [sort, setSort] = useState('default')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const { addToCart } = useCart()

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    setQuery(params.get('q') || '')
  }, [location.search])

  useEffect(() => {
    const loadBooks = async () => {
      setLoading(true)
      setError('')
      try {
        const response = await getLivros()
        setBooks(response.data.map(normalizeLivro))
      } catch {
        setError('Não foi possível carregar os livros. Tente novamente mais tarde.')
      } finally {
        setLoading(false)
      }
    }

    loadBooks()
  }, [])

  const categories = useMemo(() => {
    const unique = new Set(books.map((book) => book.category || 'Sem categoria'))
    return ['Todos', ...Array.from(unique)]
  }, [books])

  const filteredBooks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return books.filter((book) => {
      const text = [book.title, book.author, book.category, book.description].join(' ').toLowerCase()
      const matchesQuery = normalizedQuery === '' || text.includes(normalizedQuery)
      const matchesCategory = category === 'Todos' || (book.category || 'Sem categoria') === category
      const matchesPrice =
        priceRange === 'all' ||
        (priceRange === '0-49' && book.price < 50) ||
        (priceRange === '50-99' && book.price >= 50 && book.price <= 100) ||
        (priceRange === '100' && book.price > 100)
      return matchesQuery && matchesCategory && matchesPrice
    })
  }, [books, query, category, priceRange])

  const sortedBooks = useMemo(() => {
    const items = [...filteredBooks]
    if (sort === 'priceAsc') return items.sort((a, b) => a.price - b.price)
    if (sort === 'priceDesc') return items.sort((a, b) => b.price - a.price)
    if (sort === 'nameAsc') return items.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'))
    if (sort === 'nameDesc') return items.sort((a, b) => b.title.localeCompare(a.title, 'pt-BR'))
    return items
  }, [filteredBooks, sort])

  return (
    <main className="page-shell page-shell-large">
      <section className="page-header page-header-slim">
        <div>
          <p className="eyebrow">Coleção completa</p>
          <h1>Encontre o seu próximo livro com o visual de uma livraria profissional.</h1>
          <p>Busque por autor, categoria ou faixa de preço e explore títulos conectados ao backend Spring Boot.</p>
        </div>
      </section>

      <div className="books-toolbar">
        <SearchBar
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onSubmit={(event) => event.preventDefault()}
        />

        <div className="toolbar-filters">
          <CategoryFilter
            label="Categoria"
            options={categories}
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          />
          <CategoryFilter
            label="Faixa de preço"
            options={priceRanges}
            value={priceRange}
            onChange={(event) => setPriceRange(event.target.value)}
          />
          <CategoryFilter
            label="Ordenar"
            options={sortOptions}
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          />
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <BookList
        books={sortedBooks}
        loading={loading}
        emptyMessage="Nenhum livro encontrado com os filtros selecionados."
        onAddToCart={addToCart}
        onShowDetails={(bookItem) => navigate(`/livros/${bookItem.id}`)}
      />

      <div className="page-footer-actions">
        <p>
          Não encontrou o título ideal? Navegue pela página de autores ou volte ao topo para refinar sua pesquisa.
        </p>
        <Button variant="secondary" outline onClick={() => navigate('/autores')}>
          Ver autores em destaque
        </Button>
      </div>
    </main>
  )
}
