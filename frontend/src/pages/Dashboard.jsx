import { ListChecks, CheckCircle2, XCircle, MinusCircle, Percent, RefreshCw } from 'lucide-react'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, PieChart, Pie } from 'recharts'
import Page from '../components/Page.jsx'
import StatCard from '../components/StatCard.jsx'
import ChartCard from '../components/ChartCard.jsx'
import DataTable from '../components/DataTable.jsx'

// Empty until Phase 2 supplies real execution data. No sample results.
const trend = []
const distribution = []

export default function Dashboard({ backend }) {
  const stats = [
    ['Total tests', 0, ListChecks, 'text-indigo-600'], ['Passed', 0, CheckCircle2, 'text-green-600'],
    ['Failed', 0, XCircle, 'text-red-600'], ['Skipped', 0, MinusCircle, 'text-amber-500'],
    ['Success rate', '0%', Percent, 'text-blue-600'],
  ]
  return (
    <Page title="Dashboard" note="No execution yet">
      <div className="card flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm">
          {backend.loading ? 'Contacting backend…' : backend.data
            ? `${backend.data.application} is ${backend.data.status} (Java ${backend.data.javaVersion}), checked ${new Date(backend.data.timestamp).toLocaleTimeString()}`
            : `Cannot reach backend: ${backend.error}. Start Spring Boot on port 8080, then refresh.`}
        </p>
        <button className="btn flex items-center gap-2" onClick={backend.refresh} disabled={backend.loading}>
          <RefreshCw size={16} className={backend.loading ? 'animate-spin' : ''} />Refresh
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map(([label, value, icon, color]) => <StatCard key={label} {...{ label, value, icon, color }} />)}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Execution trend" empty={!trend.length}>
          <ResponsiveContainer><LineChart data={trend}><XAxis dataKey="date" /><YAxis /><Tooltip /><Line dataKey="passed" stroke="#4f46e5" /></LineChart></ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Web, API and mobile distribution" empty={!distribution.length}>
          <ResponsiveContainer><PieChart><Pie data={distribution} dataKey="value" nameKey="name" fill="#4f46e5" /><Tooltip /></PieChart></ResponsiveContainer>
        </ChartCard>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {[['Web suite', 'Phase 3'], ['API suite', 'Phase 4'], ['Mobile suite', 'Phase 5']].map(([name, phase]) => (
          <div key={name} className="card"><h2 className="font-semibold">{name}</h2><p className="text-sm text-slate-500">Automation arrives in {phase}.</p></div>
        ))}
      </div>
      <DataTable title="Recent executions" columns={['ID', 'Suite', 'Date', 'Passed', 'Failed', 'Status']} />
    </Page>
  )
}
