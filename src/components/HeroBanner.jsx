export default function HeroBanner({ totalBooks = 0, totalAuthors = 0 }) {
  return (
    <section className="hero-banner">
      <div className="hero-copy">
        <p className="eyebrow">Livraria Neon</p>
        <h1>Descubra livros incríveis com visual premium e energia neon.</h1>
        <p>
          Acesse o catálogo direto do backend, explore por autor, categoria e preço, e compre com experiência moderna.
        </p>
      </div>

      <div className="hero-stats">
        <div className="hero-stat-card">
          <span>{totalBooks}</span>
          <p>Livros disponíveis</p>
        </div>
        <div className="hero-stat-card">
          <span>{totalAuthors}</span>
          <p>Autores cadastrados</p>
        </div>
      </div>
    </section>
  )
}
