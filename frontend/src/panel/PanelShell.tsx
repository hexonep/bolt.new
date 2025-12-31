import { NavLink, Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'

const links = [
  { to: 'content', label: 'Content' },
  { to: 'presets', label: 'Presets' },
  { to: 'mode', label: 'Mode' },
  { to: 'integrations', label: 'Integrations' },
  { to: 'system', label: 'System' }
]

export const PanelShell = () => (
  <div className="min-h-screen bg-muted/30">
    <div className="grid min-h-screen grid-cols-[220px_1fr]">
      <aside className="hidden border-r border-muted bg-white p-4 md:block">
        <div className="text-lg font-semibold">Website OS</div>
        <nav className="mt-6 grid gap-2 text-sm">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 ${isActive ? 'bg-accent text-white' : 'text-muted-foreground'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="p-6">
        <motion.div
          key="panel"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mx-auto grid max-w-6xl gap-6"
        >
          <Outlet />
        </motion.div>
      </main>
    </div>
    <nav className="fixed bottom-0 left-0 right-0 flex justify-around border-t border-muted bg-white/90 p-2 text-xs md:hidden">
      {links.map((link) => (
        <NavLink key={link.to} to={link.to} className={({ isActive }) => (isActive ? 'text-accent' : 'text-muted-foreground')}>
          {link.label}
        </NavLink>
      ))}
    </nav>
  </div>
)
