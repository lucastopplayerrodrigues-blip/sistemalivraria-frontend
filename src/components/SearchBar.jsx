export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form className="search-panel" onSubmit={onSubmit} role="search">
      <input
        type="search"
        placeholder="Buscar por título, autor ou categoria"
        value={value}
        onChange={onChange}
        aria-label="Pesquisar livros"
      />
      <button type="submit" className="button button-primary">
        Buscar
      </button>
    </form>
  )
}
