import { fireEvent, render, screen } from '@testing-library/react'
import { PluginList } from '@/components/PluginList'
import type { Plugin } from '@/lib/plugins'

// app/page.tsx is now an async Server Component that reads from the database,
// so it can't be rendered directly in jsdom. The filter/search behavior lives
// entirely in PluginList (a client component), so we test that in isolation.

function makePlugin(overrides: Partial<Plugin>): Plugin {
  return {
    id: overrides.slug ?? 'id',
    slug: 'plugin',
    name: 'Plugin',
    category: 'EFFECT',
    free: false,
    price: 0,
    isNew: false,
    description: '',
    downloadUrl: null,
    purchaseUrl: null,
    sortOrder: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  }
}

const SAMPLE_PLUGINS: Plugin[] = [
  makePlugin({ slug: 'raw-swing-fx', name: 'Raw Swing FX', category: 'EFFECT', price: 39, isNew: true }),
  makePlugin({ slug: 'ruga-bass', name: 'Ruga Bass', category: 'SYNTH', price: 49 }),
  makePlugin({ slug: 'tape-ghost', name: 'Tape Ghost', category: 'EFFECT', free: true }),
]

describe('PluginList', () => {
  it('renders all plugins', () => {
    render(<PluginList plugins={SAMPLE_PLUGINS} />)
    expect(screen.getByText('Raw Swing FX')).toBeInTheDocument()
    expect(screen.getByText('Ruga Bass')).toBeInTheDocument()
    expect(screen.getByText('Tape Ghost')).toBeInTheDocument()
  })

  it('filters plugins by search query', () => {
    render(<PluginList plugins={SAMPLE_PLUGINS} />)
    const search = screen.getByPlaceholderText('検索')
    fireEvent.change(search, { target: { value: 'Ruga Bass' } })
    expect(screen.getByText('Ruga Bass')).toBeInTheDocument()
    expect(screen.queryByText('Tape Ghost')).not.toBeInTheDocument()
  })

  it('shows the empty state for no matches', () => {
    render(<PluginList plugins={SAMPLE_PLUGINS} />)
    const search = screen.getByPlaceholderText('検索')
    fireEvent.change(search, { target: { value: 'nonexistent plugin' } })
    expect(screen.getByText(/に一致するプラグインはありません。/)).toBeInTheDocument()
  })

  it('filters plugins by category', () => {
    render(<PluginList plugins={SAMPLE_PLUGINS} />)
    fireEvent.click(screen.getByRole('button', { name: 'シンセ' }))
    expect(screen.getByText('Ruga Bass')).toBeInTheDocument()
    expect(screen.queryByText('Raw Swing FX')).not.toBeInTheDocument()
  })
})
