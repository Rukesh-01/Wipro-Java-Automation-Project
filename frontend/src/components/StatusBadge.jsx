const colors = { ok: 'bg-green-100 text-green-700', bad: 'bg-red-100 text-red-700', idle: 'bg-slate-200 text-slate-600' }
export default function StatusBadge({ tone = 'idle', children }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${colors[tone]}`}>{children}</span>
}
