import { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Head } from '../seo/Head'
import { PanelShell } from '../panel/PanelShell'
import { RouteGuard } from '../panel/RouteGuard'
import { useAppStore } from '../core/state/store'

const ModeHome = lazy(() => import('../modes/ModeHome'))
const ModeLanding = lazy(() => import('../modes/ModeLanding'))
const PanelContent = lazy(() => import('../panel/pages/content'))
const PanelPresets = lazy(() => import('../panel/pages/presets'))
const PanelMode = lazy(() => import('../panel/pages/mode'))
const PanelIntegrations = lazy(() => import('../panel/pages/integrations'))
const PanelSystem = lazy(() => import('../panel/pages/system'))
const NotFound = lazy(() => import('../modes/NotFound'))

export const AppRouter = () => {
  const config = useAppStore((state) => state.siteConfig)
  const modePath = config?.mode || 'ecommerce'

  return (
    <Suspense fallback={<div className="p-6">Loading</div>}>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Head path="/" />
              <ModeHome />
            </>
          }
        />
        <Route path="/mode/:mode" element={<ModeLanding />} />
        <Route
          path="/panel"
          element={
            <RouteGuard>
              <PanelShell />
            </RouteGuard>
          }
        >
          <Route index element={<Navigate to="content" replace />} />
          <Route path="content" element={<PanelContent />} />
          <Route path="presets" element={<PanelPresets />} />
          <Route path="mode" element={<PanelMode />} />
          <Route path="integrations" element={<PanelIntegrations />} />
          <Route path="system" element={<PanelSystem />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <div className="fixed bottom-4 right-4 rounded-lg bg-white/80 px-3 py-1 text-xs">Mode: {modePath}</div>
    </Suspense>
  )
}
