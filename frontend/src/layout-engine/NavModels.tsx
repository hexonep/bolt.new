import { ReactNode } from 'react'
import clsx from 'clsx'
import { useAppStore } from '../core/state/store'

const links = ['Overview', 'Solutions', 'Pricing', 'Stories', 'Contact']

const Nav = ({ model }: { model: string }) => {
  if (model === 'leftRail') {
    return (
      <aside className="hidden w-48 flex-col gap-3 rounded-xl bg-white p-4 md:flex">
        {links.map((link) => (
          <div key={link} className="text-sm text-muted-foreground">
            {link}
          </div>
        ))}
      </aside>
    )
  }
  if (model === 'megaTop') {
    return (
      <div className="hidden w-full items-center justify-between rounded-xl bg-white px-6 py-4 md:flex">
        <div className="text-sm font-semibold">Website OS</div>
        <div className="flex gap-4 text-sm text-muted-foreground">{links.map((link) => <span key={link}>{link}</span>)}</div>
        <button className="rounded-lg bg-accent px-3 py-2 text-sm text-white">Launch</button>
      </div>
    )
  }
  if (model === 'searchFirst') {
    return (
      <div className="flex w-full flex-col gap-3 rounded-xl bg-white p-4">
        <input className="rounded-lg border border-muted bg-white px-3 py-2 text-sm" placeholder="Search" />
        <div className="flex gap-3 text-xs text-muted-foreground">{links.map((link) => <span key={link}>{link}</span>)}</div>
      </div>
    )
  }
  if (model === 'editorial') {
    return (
      <div className="flex w-full items-end justify-between border-b border-muted pb-3">
        <div className="text-2xl font-semibold">Editorial</div>
        <div className="flex gap-4 text-sm text-muted-foreground">{links.slice(0, 3).map((link) => <span key={link}>{link}</span>)}</div>
      </div>
    )
  }
  if (model === 'mapSplit') {
    return (
      <div className="grid w-full grid-cols-[1fr_2fr] gap-3">
        <div className="rounded-xl bg-white p-4 text-sm">Filters</div>
        <div className="rounded-xl bg-white p-4 text-sm">Map Canvas</div>
      </div>
    )
  }
  if (model === 'hubSpoke') {
    return (
      <div className="flex w-full items-center justify-between rounded-xl bg-white p-4">
        <div className="text-lg font-semibold">Hub</div>
        <div className="flex gap-2 text-xs text-muted-foreground">{links.map((link) => <span key={link}>{link}</span>)}</div>
      </div>
    )
  }
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 flex justify-around border-t border-muted bg-white p-3 md:hidden">
      {['Home', 'Explore', 'Search', 'Saved', 'Profile'].map((label) => (
        <div key={label} className="text-xs text-muted-foreground">
          {label}
        </div>
      ))}
    </div>
  )
}

export const NavShell = ({ children }: { children: ReactNode }) => {
  const navModel = useAppStore((state) => state.siteConfig?.navModel || 'bottomTabsNative')
  return (
    <div className={clsx('grid gap-6', navModel === 'leftRail' && 'md:grid-cols-[200px_1fr]')}>
      {navModel === 'leftRail' ? <Nav model={navModel} /> : null}
      <div className="grid gap-6">
        {navModel !== 'leftRail' ? <Nav model={navModel} /> : null}
        {children}
      </div>
      {navModel === 'bottomTabsNative' ? <Nav model={navModel} /> : null}
    </div>
  )
}
