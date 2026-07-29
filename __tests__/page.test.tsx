import { render, screen } from '@testing-library/react'
import Home from '@/app/page'

describe('Home Page', () => {
  it('renders heading', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { name: /LIL RUGA Plugin Store/i })
    expect(heading).toBeInTheDocument()
  })
})
