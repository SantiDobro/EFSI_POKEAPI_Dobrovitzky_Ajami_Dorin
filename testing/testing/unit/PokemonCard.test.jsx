import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import PokemonCard from '../../src/components/PokemonCard'

// Mock de un pokemon "completo", con los campos que el componente realmente usa
const mockPikachu = {
  id: 25,
  name: 'pikachu',
  weight: 60, // -> 6.0 kg
  height: 4, // -> 0.4 m
  base_experience: 112,
  types: [{ type: { name: 'electric' } }],
  abilities: [
    { ability: { name: 'static' } },
    { ability: { name: 'lightning-rod' } },
  ],
  stats: [
    { stat: { name: 'hp' }, base_stat: 35 },
    { stat: { name: 'special-attack' }, base_stat: 50 },
  ],
  sprites: {
    front_default: 'https://fallback.img/pikachu.png',
    other: {
      'official-artwork': {
        front_default: 'https://official.img/pikachu.png',
      },
    },
  },
}

describe('PokemonCard - unitario', () => {
  it('renderiza el nombre y el numero de pokedex paddeado', () => {
    render(<PokemonCard pokemon={mockPikachu} />)
    expect(screen.getByText('pikachu')).toBeInTheDocument()
    expect(screen.getByText('#025')).toBeInTheDocument()
  })

  it('usa la imagen del official-artwork cuando existe', () => {
    render(<PokemonCard pokemon={mockPikachu} />)
    const img = screen.getByAltText('pikachu')
    expect(img).toHaveAttribute('src', 'https://official.img/pikachu.png')
  })

  it('cae al sprite front_default si no hay official-artwork', () => {
    const sinArtwork = {
      ...mockPikachu,
      sprites: { front_default: 'https://fallback.img/pikachu.png', other: { 'official-artwork': { front_default: null } } },
    }
    render(<PokemonCard pokemon={sinArtwork} />)
    const img = screen.getByAltText('pikachu')
    expect(img).toHaveAttribute('src', 'https://fallback.img/pikachu.png')
  })

  it('renderiza un badge por cada tipo', () => {
    const bicho = { ...mockPikachu, types: [{ type: { name: 'bug' } }, { type: { name: 'poison' } }] }
    render(<PokemonCard pokemon={bicho} />)
    expect(screen.getByText('bug')).toBeInTheDocument()
    expect(screen.getByText('poison')).toBeInTheDocument()
  })

  it('calcula peso y altura dividiendo por 10 con un decimal', () => {
    render(<PokemonCard pokemon={mockPikachu} />)
    expect(screen.getByText('6.0 kg')).toBeInTheDocument()
    expect(screen.getByText('0.4 m')).toBeInTheDocument()
  })

  it('muestra "?" cuando no hay base_experience', () => {
    const sinExp = { ...mockPikachu, base_experience: null }
    render(<PokemonCard pokemon={sinExp} />)
    expect(screen.getByText('?')).toBeInTheDocument()
  })

  it('junta las habilidades separadas por coma', () => {
    render(<PokemonCard pokemon={mockPikachu} />)
    expect(screen.getByText('static, lightning-rod')).toBeInTheDocument()
  })

  it('reemplaza "special-" por "sp." en el nombre de la stat', () => {
    render(<PokemonCard pokemon={mockPikachu} />)
    expect(screen.getByText('sp.attack')).toBeInTheDocument()
  })

  it('cappea el ancho de la barra de stat en 100% aunque el valor supere 255', () => {
    const statAlta = { ...mockPikachu, stats: [{ stat: { name: 'hp' }, base_stat: 999 }] }
    const { container } = render(<PokemonCard pokemon={statAlta} />)
    const fill = container.querySelector('.stat-fill')
    expect(fill.style.width).toBe('100%')
  })
})
