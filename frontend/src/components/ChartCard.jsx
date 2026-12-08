export default function ChartCard({ title, empty, children }) {
  return (
    <section className="card">
      <h2 className="mb-3 font-semibold">{title}</h2>
      <div className="flex h-60 items-center justify-center text-sm text-slate-400">{empty ? 'No execution yet' : children}</div>
    </section>
  )
}
