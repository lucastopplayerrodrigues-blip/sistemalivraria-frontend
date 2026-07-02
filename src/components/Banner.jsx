import { Link } from 'react-router-dom'

export default function Banner({ totalBooks, totalAuthors }) {
  return (
    <section className="home-hero">
      <div className="hero-card hero-card-large">
        <div className="hero-content">
          <p className="eyebrow">Destino da leitura</p>
          <h1>Uma loja de livros online com design premium e experiência fluida.</h1>
          <p>Explore lançamentos, promoções e best sellers conectados diretamente ao backend da sua livraria.</p>
          <div className="hero-actions">
            <Link to="/livros" className="button button-primary">
              Ver catálogo completo
            </Link>
            <Link to="/autores" className="button button-secondary outline">
              Conhecer autores
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-card hero-card-stats">
        <div className="stat-item">
          <span>{totalBooks}</span>
          <p>Livros atualizados</p>
        </div>
        <div className="stat-item">
          <span>{totalAuthors}</span>
          <p>Autores em destaque</p>
        </div>
        <div className="stat-item">
          <span>67%</span>
          <p>de clientes recomendam</p>
        </div>
      </div>
    </section>
  )
}
