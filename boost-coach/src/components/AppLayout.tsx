import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Home,
  MessageCircle,
  GraduationCap,
  Lightbulb,
  TrendingUp,
  Building2,
  Settings,
  Zap,
} from 'lucide-react'
import { useApp, useLevel, useScore } from '@/lib/store'
import { Avatar, Logo, TestingPill } from '@/components/ui'
import { cn } from '@/lib/util'
import { useEffect } from 'react'

const NAV = [
  { to: '/app', end: true, label: 'Home', icon: Home },
  { to: '/app/coach', label: 'Coach', icon: MessageCircle },
  { to: '/app/skills', label: 'Skills', icon: GraduationCap },
  { to: '/app/usecases', label: 'Use Case Studio', icon: Lightbulb },
  { to: '/app/progress', label: 'Progress', icon: TrendingUp },
  { to: '/app/hq', label: 'Boost HQ', icon: Building2 },
  { to: '/app/settings', label: 'Settings', icon: Settings },
]

export default function AppLayout() {
  const profile = useApp((s) => s.profile)
  const score = useScore()
  const level = useLevel()
  const navigate = useNavigate()

  useEffect(() => {
    if (!profile) navigate('/start', { replace: true })
  }, [profile, navigate])

  if (!profile) return null

  return (
    <div className="flex min-h-screen bg-paper">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[232px] flex-col border-r border-line bg-card lg:flex">
        <div className="flex h-16 items-center px-5">
          <NavLink to="/">
            <Logo />
          </NavLink>
        </div>
        <nav className="flex-1 space-y-0.5 px-3 py-2">
          {NAV.map(({ to, end, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end as boolean | undefined}
              className={({ isActive }) =>
                cn(
                  'group flex items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] font-semibold transition-colors',
                  isActive ? 'bg-ink text-paperdark' : 'text-ink2 hover:bg-line2/70 hover:text-ink',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={cn('h-[17px] w-[17px]', isActive ? 'text-accent' : 'text-ink3 group-hover:text-ink2')} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="border-t border-line p-4">
          <div className="flex items-center gap-3">
            <Avatar name={profile.name} />
            <div className="min-w-0">
              <div className="truncate text-[13px] font-bold text-ink">{profile.name}</div>
              <div className="flex items-center gap-1 text-[11.5px] font-semibold text-ink3">
                <Zap className="h-3 w-3 text-accent" fill="currentColor" strokeWidth={0} />
                {level.name} · <span className="tnum">{score}</span>
              </div>
            </div>
          </div>
          <TestingPill className="mt-3 w-full justify-center" />
        </div>
      </aside>

      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-card px-4 lg:hidden">
        <NavLink to="/">
          <Logo />
        </NavLink>
        <TestingPill />
      </div>

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-card lg:hidden">
        {NAV.slice(0, 5).map(({ to, end, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={end as boolean | undefined}
            className={({ isActive }) =>
              cn(
                'flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold',
                isActive ? 'text-ink' : 'text-ink3',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={cn('h-5 w-5', isActive && 'text-accent')} />
                {label.split(' ')[0]}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Main */}
      <main className="min-w-0 flex-1 pb-20 pt-14 lg:ml-[232px] lg:pb-0 lg:pt-0">
        <Outlet />
      </main>
    </div>
  )
}
