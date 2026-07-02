import { useState } from 'react'
import { FiSearch, FiShoppingCart, FiUser, FiHome, FiBookOpen } from 'react-icons/fi'
import { NavLink, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function Navbar() {
  const { count } = useCart()
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (event) => {
    event.preventDefault()
    const searchValue = query.trim()
    navigate(`/livros${searchValue ? `?q=${encodeURIComponent(searchValue)}` : ''}`)
  }

  return (
    <header className="site-header">
      <div className="brand-block">
        <div className="brand-logo">A</div>
        <div className="brand-name">
          <span>Livraria Aura</span>
          <p>Visual profissional, compra simples.</p>
        </div>
      </div>

      <form className="search-bar" onSubmit={handleSearch} role="search">
        <FiSearch className="search-icon" />
        <input
          type="search"
          aria-label="Pesquisar livros"
          placeholder="Buscar livros, autores, categorias..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <button type="submit" className="button button-primary button-small">
          Buscar
        </button>
      </form>

      <nav className="main-navigation" aria-label="Menu principal">
        <NavLink to="/" end>
          <FiHome /> Home
        </NavLink>
        <NavLink to="/livros">
          <FiBookOpen /> Livros
        </NavLink>
        <NavLink to="/autores">Autores</NavLink>
        <NavLink to="/cart" className="cart-link">
          <FiShoppingCart /> Carrinho
          <span className="cart-badge" aria-label="Quantidade de itens no carrinho">{count}</span>
        </NavLink>
        <NavLink to="/conta">
          <FiUser /> Conta
        </NavLink>
      </nav>
    </header>
  )
}
