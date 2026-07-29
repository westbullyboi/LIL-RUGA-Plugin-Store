interface PluginFilterProps {
  onFilterChange: (filters: FilterValues) => void
  onSortChange: (sort: string) => void
}

export interface FilterValues {
  format: string
  priceMin: number
  priceMax: number
}

export function PluginFilter({ onFilterChange, onSortChange }: PluginFilterProps) {
  const handleFormatChange = (format: string) => {
    onFilterChange({ format, priceMin: 0, priceMax: 99999 })
  }

  const handlePriceChange = (min: number, max: number) => {
    onFilterChange({ format: '', priceMin: min, priceMax: max })
  }

  return (
    <div
      style={{
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        padding: '20px',
        backgroundColor: '#f9f9f9',
      }}
    >
      <h3 style={{ margin: '0 0 20px 0' }}>Filters</h3>

      {/* Format Filter */}
      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Format</h4>
        <label style={{ display: 'block', marginBottom: '8px' }}>
          <input
            type="radio"
            name="format"
            value=""
            onChange={() => handleFormatChange('')}
            defaultChecked
          />
          All Formats
        </label>
        <label style={{ display: 'block', marginBottom: '8px' }}>
          <input
            type="radio"
            name="format"
            value="VST3"
            onChange={() => handleFormatChange('VST3')}
          />
          VST3
        </label>
        <label style={{ display: 'block', marginBottom: '8px' }}>
          <input
            type="radio"
            name="format"
            value="AU"
            onChange={() => handleFormatChange('AU')}
          />
          AU (Mac)
        </label>
      </div>

      {/* Price Filter */}
      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Price</h4>
        <label style={{ display: 'block', marginBottom: '8px' }}>
          <input
            type="radio"
            name="price"
            value="all"
            onChange={() => handlePriceChange(0, 99999)}
            defaultChecked
          />
          All Prices
        </label>
        <label style={{ display: 'block', marginBottom: '8px' }}>
          <input
            type="radio"
            name="price"
            value="free"
            onChange={() => handlePriceChange(0, 0)}
          />
          Free Only
        </label>
        <label style={{ display: 'block', marginBottom: '8px' }}>
          <input
            type="radio"
            name="price"
            value="under50"
            onChange={() => handlePriceChange(0.01, 50)}
          />
          Under $50
        </label>
        <label style={{ display: 'block', marginBottom: '8px' }}>
          <input
            type="radio"
            name="price"
            value="over50"
            onChange={() => handlePriceChange(50, 99999)}
          />
          $50+
        </label>
      </div>

      {/* Sort */}
      <div>
        <h4 style={{ margin: '0 0 10px 0', fontSize: '14px' }}>Sort By</h4>
        <select
          onChange={(e) => onSortChange(e.target.value)}
          defaultValue="newest"
          style={{
            width: '100%',
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #ddd',
          }}
        >
          <option value="newest">Newest</option>
          <option value="rating">Highest Rated</option>
          <option value="downloads">Most Downloaded</option>
          <option value="price">Price: Low to High</option>
        </select>
      </div>
    </div>
  )
}
