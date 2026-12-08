import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Globe, Braces, Smartphone, Database, History, FileText, Settings } from 'lucide-react'
const links = [
  ['/', 'Dashboard', LayoutDashboard], ['/web', 'Web Testing', Globe], ['/api-testing', 'API Testing', Braces],
  ['/mobile', 'Mobile Testing', Smartphone], ['/data', 'Test Data', Database], ['/history', 'Execution History', History],
  ['/reports', 'Reports', FileText], ['/settings', 'Settings', Settings],
]
export default function Sidebar() {
  return (
    <aside className="bg-slate-900 p-3 text-slate-300 md:min-h-screen md:w-60 md:shrink-0">
      <div className="px-3 py-3 text-xl font-bold text-white">ShopTest Pro</div>
      <nav className="flex gap-1 overflow-x-auto md:flex-col">
        {links.map(([to, label, Icon]) => (
          <NavLink key={to} to={to} end className={({ isActive }) =>
            `flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-sm ${isActive ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}>
            <Icon size={18} />{label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
