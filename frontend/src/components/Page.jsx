export default function Page({ title, note, children }) {
  return (
    <div className="space-y-6">
      <div><h1 className="text-2xl font-bold">{title}</h1><p className="text-sm text-slate-500">{note}</p></div>
      {children}
    </div>
  )
}
