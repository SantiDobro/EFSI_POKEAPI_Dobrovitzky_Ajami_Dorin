import { useState } from 'react'
import SearchBar from './components/SearchBar'
import PokemonCard from './components/PokemonCard'

function App() {
  const [input, setInput] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function buscarPokemon() {
    const nombre = input.toLowerCase().trim()

    if (nombre === '') {
      setError('Escribí un Pokémon')
      return
    }

    setLoading(true)
    setPokemon(null)
    setError('')

    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
      if (!res.ok) throw new Error('No existe')
      const data = await res.json()
      setPokemon(data)
    } catch {
      setError('Pokémon no encontrado 😢')
    }

    setLoading(false)
  }

  return (
    <div>
      <h1>Mini Pokédex</h1>

      <SearchBar
        valor={input}
        onChange={e => setInput(e.target.value)}
        onBuscar={buscarPokemon}
      />

      {loading && <p id="loading">Buscando...</p>}

      {error && <p className="error">{error}</p>}

      {pokemon && <PokemonCard pokemon={pokemon} />}
    </div>
  )
}

export default App
