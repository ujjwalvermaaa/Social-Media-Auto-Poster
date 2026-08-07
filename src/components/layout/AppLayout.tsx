import { NavLink, Outlet } from 'react-router-dom'
import {
  BarChart3,
  CalendarDays,
  LayoutDashboard,
  PenSquare,
  Share2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Sidebar } from './Sidebar'

const mobileNav = [
  { label: 'Pulse', icon: LayoutDashboard, path: '/app' },
  { label: 'Posts', icon: PenSquare, path: '/app/posts' },
  { label: 'Calendar', icon: CalendarDays, path: '/app/calendar' },
  { label: 'Platforms', icon: Share2, path: '/app/platforms' },
  { label: 'Analytics', icon: BarChart3, path: '/app/analytics' },
]

export function AppLayout() {
  return (
    <div className="app-mesh relative flex min-h-screen text-ink">
      <div className="pointer-events-none absolute inset-0 noise-overlay" />
      <Sidebar />
      <main className="relative z-10 flex min-w-0 flex-1 flex-col overflow-hidden pb-20 md:pb-0">
        <Outlet />
      </main>

      <nav className="fixed inset-x-3 bottom-3 z-30 flex items-center justify-between rounded-[1.5rem] bg-ink px-2 py-2 text-white md:hidden">
        {mobileNav.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/app'}
            className={({ isActive }) =>
              cn(
                'flex flex-1 flex-col items-center gap-1 rounded-xl px-1 py-2 text-[10px]',
                isActive ? 'bg-lime text-ink' : 'text-white/45',
              )
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
