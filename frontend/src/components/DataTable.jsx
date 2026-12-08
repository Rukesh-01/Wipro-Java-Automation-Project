export default function DataTable({ title, columns, rows = [], empty = 'No execution yet' }) {
  return (
    <section className="card overflow-x-auto">
      <h2 className="mb-3 font-semibold">{title}</h2>
      <table className="w-full text-left text-sm">
        <thead><tr>{columns.map(c => <th key={c} className="whitespace-nowrap border-b p-2 text-slate-500">{c}</th>)}</tr></thead>
        <tbody>
          {rows.length ? rows.map((row, i) => (
            <tr key={i}>{row.map((cell, j) => <td key={j} className="border-b p-2">{cell}</td>)}</tr>
          )) : <tr><td colSpan={columns.length} className="p-8 text-center text-slate-400">{empty}</td></tr>}
        </tbody>
      </table>
    </section>
  )
}
