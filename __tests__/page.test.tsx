import { fireEvent, render, screen } from '@testing-library/react'
import Home from '@/app/page'

describe('Home Page', () => {
  it('renders the hero heading', () => {
    render(<Home />)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveTextContent('ビートのための、無骨な道具。')
  })

  it('renders the plugin list', () => {
    render(<Home />)
    expect(screen.getByText('Raw Swing FX')).toBeInTheDocument()
    expect(screen.getByText('Ruga Bass')).toBeInTheDocument()
  })

  it('filters plugins by search query', () => {
    render(<Home />)
    const search = screen.getByPlaceholderText('検索')
    fireEvent.change(search, { target: { value: 'Ruga Bass' } })
    expect(screen.getByText('Ruga Bass')).toBeInTheDocument()
    expect(screen.queryByText('Tape Ghost')).not.toBeInTheDocument()
  })

  it('shows the empty state for no matches', () => {
    render(<Home />)
    const search = screen.getByPlaceholderText('検索')
    fireEvent.change(search, { target: { value: 'nonexistent plugin' } })
    expect(screen.getByText(/に一致するプラグインはありません。/)).toBeInTheDocument()
  })
})
