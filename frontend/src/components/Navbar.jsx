import StatusBadge from './StatusBadge.jsx'
export default function Navbar({ backend }) {
  const { loading, data } = backend
  return (
    <header className="flex items-center justify-between border-b bg-white px-4 py-3 md:px-8">
      <span className="text-sm text-slate-500">QA automation dashboard</span>
      <StatusBadge tone={loading ? 'idle' : data ? 'ok' : 'bad'}>
        {loading ? 'Checking backend…' : data ? 'Backend connected' : 'Backend offline'}
      </StatusBadge>
    </header>
  )
}
