import { useState } from 'react'
import {
  CurrencyTable,
  CurrencyChart,
  LeagueBadge,
  useCurrencyRates,
} from '../features/currency-rates'

export function CurrencyPage() {
  const [selected, setSelected] = useState<string | null>(null)
  const { data: rates, isLoading, isError } = useCurrencyRates()

  return (
    <div className="currency-page">
      <header className="currency-header">
        <h1>PoE2 Currency Tracker</h1>
        <LeagueBadge />
      </header>

      {isLoading && <p>Loading rates...</p>}
      {isError && <p>Failed to load rates. Is the backend running?</p>}

      {rates && (
        <div className="currency-layout">
          <CurrencyTable
            rates={rates}
            onSelect={setSelected}
            selectedName={selected}
          />
          {selected && <CurrencyChart name={selected} />}
        </div>
      )}
    </div>
  )
}
