import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'

import PokemonCard from './PokemonCard'

describe('<PokemonCard />', () => {
  it('Render PokemonCard', () => {
    render(<PokemonCard pokemonId={1} pokemonName="bulbasaur" handleShowDetail={(id) => console.log(id)} />)

    expect(screen.getByText('bulbasaur')).toBeInTheDocument()
    expect(screen.getByText('ID: #1')).toBeInTheDocument()
  })
})