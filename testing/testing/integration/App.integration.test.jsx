import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../../src/App'

// Respuesta mock parecida a la real de la pokeapi
const mockPikachuResponse = {
  name: 'pikachu',
  weight: 60,
  height: 4,
  base_experience: 112,
  types: [{ type: { name: 'electric' } }],
  abilities: [{ ability: { name: 'static' } }],
  stats: [{ stat: { name: 'speed' }, base_stat: 90 }],
  sprites: {
    front_default: 'https://fallback.img/pikachu.png',
    other: { 'official-artwork': { front_default: 'https://official.img/pikachu.png' } },
  }, id: 25,
 
}

beforeEach(() => {
  global.fetch = vi.fn()
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('App + SearchBar + PokemonCard - integracion', () => {
  it('busca un pokemon, muestra loading y despues la card con los datos', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockPikachuResponse,
    })

    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText('Ej: pikachu')
    await user.type(input, 'pikachu')
    await user.click(screen.getByRole('button', { name: /buscar/i }))

    // se llamo a la api con el nombre en minuscula y sin espacios
    expect(global.fetch).toHaveBeenCalledWith('https://pokeapi.co/api/v2/pokemon/pikachu')

    await waitFor(() => {
      expect(screen.getByText('pikachu')).toBeInTheDocument()
    })
    expect(screen.queryByText('Buscando...')).not.toBeInTheDocument()
  })

  it('busca al presionar Enter en el input, sin tocar el boton', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: async () => mockPikachuResponse })
    const user = userEvent.setup()
    render(<App />)

    const input = screen.getByPlaceholderText('Ej: pikachu')
    await user.type(input, 'pikachu{Enter}')

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith('https://pokeapi.co/api/v2/pokemon/pikachu')
    })
  })

  it('muestra error si la api responde que no existe el pokemon', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false })

    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByPlaceholderText('Ej: pikachu'), 'noexiste')
    await user.click(screen.getByRole('button', { name: /buscar/i }))

    await waitFor(() => {
      expect(screen.getByText('Pokémon no encontrado 😢')).toBeInTheDocument()
    })
    expect(screen.queryByText('pikachu')).not.toBeInTheDocument()
  })

  it('no llama a la api si el input esta vacio y muestra el mensaje de error correspondiente', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /buscar/i }))

    expect(screen.getByText('Escribí un Pokémon')).toBeInTheDocument()
    expect(global.fetch).not.toHaveBeenCalled()
  })

  it('normaliza el nombre a minusculas y sin espacios antes de buscar', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, json: async () => mockPikachuResponse })
    const user = userEvent.setup()
    render(<App />)

    await user.type(screen.getByPlaceholderText('Ej: pikachu'), '  PIKACHU  ')
    await user.click(screen.getByRole('button', { name: /buscar/i }))

    expect(global.fetch).toHaveBeenCalledWith('https://pokeapi.co/api/v2/pokemon/pikachu')
  })
})
