export default function StatCard({ label, value, icon: Icon, color }) {
  return (
    <div className="card flex items-center justify-between">
      <div><p className="text-sm text-slate-500">{label}</p><p className="text-3xl font-bold">{value}</p></div>
      <Icon className={color} size={28} />
    </div>
  )
}
