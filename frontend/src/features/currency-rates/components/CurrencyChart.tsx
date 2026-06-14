import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts'
import { useCurrencyHistory } from '../hooks/useCurrencyHistory'

interface Props {
  name: string
}

export function CurrencyChart({ name }: Props) {
  const { data, isLoading } = useCurrencyHistory(name)

  if (isLoading) return <p>Loading chart...</p>
  if (!data?.length) return <p>No history yet.</p>

  const chartData = [...data]
    .reverse()
    .map((r) => ({
      time: new Date(r.createdAt).toLocaleTimeString(),
      chaos: r.chaosEquivalent,
    }))

  return (
    <div className="currency-chart">
      <h3>{name} — Chaos Equivalent History</h3>
      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" tick={{ fontSize: 11 }} />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="chaos" stroke="#c89b3c" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
