import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BarChart3,
  CalendarDays,
  Image,
  LayoutDashboard,
  LogOut,
  PenSquare,
  Settings,
  Share2,
  Workflow,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/store/useAuthStore'

const navItems = [
  { label: 'Pulse', icon: LayoutDashboard, path: '/app' },
  { label: 'Posts', icon: PenSquare, path: '/app/posts' },
  { label: 'Calendar', icon: CalendarDays, path: '/app/calendar' },
  { label: 'Platforms', icon: Share2, path: '/app/platforms' },
  { label: 'Media', icon: Image, path: '/app/media' },
  { label: 'Analytics', icon: BarChart3, path: '/app/analytics' },
  { label: 'Automations', icon: Workflow, path: '/app/automations' },
  { label: 'Settings', icon: Settings, path: '/app/settings' },
]

export function Sidebar() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  return (
    <aside className="relative z-20 m-3 hidden h-[calc(100vh-1.5rem)] w-[4.75rem] shrink-0 flex-col rounded-[1.75rem] bg-ink text-white md:flex lg:m-4 lg:w-60">
      <div className="flex items-center gap-3 px-4 pt-5 lg:px-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-lime font-display text-sm font-bold text-ink">
          AP
        </div>
        <div className="hidden lg:block">
          <p className="font-display text-sm tracking-wide">Auto-Poster</p>
          <p className="text-[11px] text-white/40">Command center</p>
        </div>
      </div>

      <nav className="mt-6 flex-1 space-y-1 overflow-y-auto px-2 lg:px-3">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/app'}
            className={({ isActive }) =>
              cn(
                'relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition',
                isActive ? 'text-ink' : 'text-white/55 hover:bg-white/5 hover:text-white',
              )
            }
          >
            {({ isActive }) => (
              <>
                {isActive ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-2xl bg-lime"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                ) : null}
                <item.icon className="relative z-10 h-4 w-4 shrink-0" />
                <span className="relative z-10 hidden font-medium lg:inline">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3 lg:p-4">
        <div className="mb-3 hidden items-center gap-3 lg:flex">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-coral text-xs font-bold text-white">
            {(user?.name ?? 'U')
              .split(' ')
              .map((n) => n[0])
              .join('')
              .slice(0, 2)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{user?.name}</p>
            <p className="truncate text-[11px] text-white/40">{user?.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            logout()
            navigate('/login')
          }}
          className="flex w-full items-center justify-center gap-2 rounded-2xl px-3 py-2 text-sm text-white/50 transition hover:bg-white/5 hover:text-white lg:justify-start"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden lg:inline">Sign out</span>
        </button>
      </div>
    </aside>
  )
}
