import { useLeague } from '../hooks/useCurrencyRates'

export function LeagueBadge() {
  const { data, isLoading } = useLeague()

  return (
    <span className="league-badge">
      {isLoading ? '...' : (data?.league ?? 'Unknown')}
    </span>
  )
}
