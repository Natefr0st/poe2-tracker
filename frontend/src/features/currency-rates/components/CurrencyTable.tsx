import { useState } from 'react'
import type { CurrencyRate } from '../types/currency.types'

type SortKey = 'name' | 'chaosEquivalent' | 'divineEquivalent'

interface Props {
  rates: CurrencyRate[]
  onSelect: (name: string) => void
  selectedName: string | null
}

export function CurrencyTable({ rates, onSelect, selectedName }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>('chaosEquivalent')
  const [sortAsc, setSortAsc] = useState(false)

  const sorted = [...rates].sort((a, b) => {
    const av = a[sortKey]
    const bv = b[sortKey]
    if (typeof av === 'string') return sortAsc ? av.localeCompare(bv as string) : (bv as string).localeCompare(av)
    return sortAsc ? (av as number) - (bv as number) : (bv as number) - (av as number)
  })

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc((p) => !p)
    else { setSortKey(key); setSortAsc(false) }
  }

  const arrow = (key: SortKey) => sortKey === key ? (sortAsc ? ' ↑' : ' ↓') : ''

  return (
    <table className="currency-table">
      <thead>
        <tr>
          <th>Icon</th>
          <th onClick={() => handleSort('name')} style={{ cursor: 'pointer' }}>Name{arrow('name')}</th>
          <th onClick={() => handleSort('chaosEquivalent')} style={{ cursor: 'pointer' }}>Chaos{arrow('chaosEquivalent')}</th>
          <th onClick={() => handleSort('divineEquivalent')} style={{ cursor: 'pointer' }}>Divine{arrow('divineEquivalent')}</th>
        </tr>
      </thead>
      <tbody>
        {sorted.map((r) => (
          <tr
            key={r.id}
            onClick={() => onSelect(r.name)}
            className={selectedName === r.name ? 'selected' : ''}
            style={{ cursor: 'pointer' }}
          >
            <td>
              {r.icon && <img src={r.icon} alt={r.name} width={24} height={24} />}
            </td>
            <td>{r.name}</td>
            <td>{r.chaosEquivalent.toFixed(2)}</td>
            <td>{r.divineEquivalent.toFixed(4)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
