import { useState } from 'react'
import { useMutation, useQuery } from '@tanstack/react-query'
import { api } from '../../core/api/client'

const integrationLoaders: Record<string, () => Promise<{ default: () => JSX.Element }>> = {
  crm: () => import('../integrations/crm'),
  analytics: () => import('../integrations/analytics'),
  payments: () => import('../integrations/payments')
}

type Integration = {
  key: string
  name: string
  status: 'connected' | 'disconnected'
}

const IntegrationsPage = () => {
  const { data } = useQuery({
    queryKey: ['integrations'],
    queryFn: () => api.get<Integration[]>('/os/v1/integrations')
  })
  const [ActiveWizard, setActiveWizard] = useState<(() => JSX.Element) | null>(null)
  const connectMutation = useMutation({
    mutationFn: (key: string) => api.post(`/os/v1/integrations/${key}/connect`),
    onSuccess: (_, key) => {
      const loader = integrationLoaders[key]
      if (loader) {
        loader().then((module) => setActiveWizard(() => module.default))
      }
    }
  })

  const disconnectMutation = useMutation({
    mutationFn: (key: string) => api.post(`/os/v1/integrations/${key}/disconnect`)
  })

  return (
    <div className="grid gap-4">
      <div className="text-lg font-semibold">Integrations</div>
      <div className="grid gap-3 md:grid-cols-2">
        {(data || []).map((integration) => (
          <div key={integration.key} className="rounded-xl border border-muted bg-white p-4">
            <div className="text-sm text-muted-foreground">{integration.name}</div>
            <div className="mt-2 text-xs text-muted-foreground">Status: {integration.status}</div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => connectMutation.mutate(integration.key)}
                className="rounded-lg bg-accent px-3 py-2 text-sm text-white"
              >
                Connect
              </button>
              <button
                onClick={() => disconnectMutation.mutate(integration.key)}
                className="rounded-lg border border-muted px-3 py-2 text-sm"
              >
                Disconnect
              </button>
            </div>
          </div>
        ))}
      </div>
      {ActiveWizard ? (
        <div className="rounded-xl border border-muted bg-white p-4">
          <ActiveWizard />
        </div>
      ) : null}
    </div>
  )
}

export default IntegrationsPage
