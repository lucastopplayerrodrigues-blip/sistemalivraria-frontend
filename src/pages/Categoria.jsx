import { useEffect, useMemo, useState } from 'react'
import { getLivros, normalizeLivro } from '../services/livrariaService.js'

export default function Categoria() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fallbackCover = 'https://via.placeholder.com/420x600/1a0329/ffffff?text=Capa+Indispon%C3%ADvel'

  useEffect(() => {
    const loadBooks = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await getLivros()
        setBooks(response.data.map(normalizeLivro))
      } catch {
        setError('Não foi possível carregar as categorias. Tente novamente.')
      } finally {
        setLoading(false)
      }
    }

    loadBooks()
  }, [])

  const groups = useMemo(() => {
    return books.reduce((acc, book) => {
      const genre = book.category || 'Sem categoria'

      if (!acc[genre]) {
        acc[genre] = {
          count: 0,
          cover: book.image || fallbackCover,
        }
      }

      acc[genre].count += 1
      return acc
    }, {})
  }, [books, fallbackCover])

  return (
    <main className="page-shell">
      <section className="page-header">
        <div>
          <p className="eyebrow">Categoria</p>
          <h1>Browse por categoria</h1>
          <p>Veja o inventário atualizado com base nos livros disponíveis no backend.</p>
        </div>
      </section>

      {error && <div className="alert alert-error">{error}</div>}

      <section className="category-grid">
        {loading
          ? Array.from({ length: 4 }).map((_, index) => (
              <article key={index} className="category-card category-card-skeleton">
                <div className="category-card-cover skeleton" />
                <div className="skeleton-text skeleton-title" />
                <div className="skeleton-text skeleton-subtitle" />
                <div className="skeleton-text skeleton-badge" />
              </article>
            ))
          : Object.entries(groups).map(([genre, group]) => (
              <article key={genre} className="category-card">
                <div className="category-media">
                  <img
                    src={group.cover}
                    alt={`Capa da categoria ${genre}`}
                    onError={(event) => {
                      event.currentTarget.src = fallbackCover
                    }}
                  />
                </div>

                <div className="category-card-copy">
                  <div>
                    <h2>{genre}</h2>
                    <p>{group.count} título(s) disponível(is)</p>
                  </div>
                  <span className="category-count">{group.count}</span>
                </div>
              </article>
            ))}
      </section>
    </main>
  )
}
