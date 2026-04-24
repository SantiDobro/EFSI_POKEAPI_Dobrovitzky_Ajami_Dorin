function SearchBar({ valor, onChange, onBuscar }) {
  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      onBuscar()
    }
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Ej: pikachu"
        value={valor}
        onChange={onChange}
        onKeyDown={handleKeyDown}
      />
      <button onClick={onBuscar}>Buscar</button>
    </div>
  )
}

export default SearchBar
