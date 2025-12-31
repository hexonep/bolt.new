import { useMutation, useQuery } from '@tanstack/react-query'
import { api } from '../../core/api/client'

const SystemPage = () => {
  const { data } = useQuery({
    queryKey: ['health'],
    queryFn: () => api.get<{ status: string; cache: string }>('/os/v1/health')
  })

  const purgeMutation = useMutation({
    mutationFn: () => api.post('/os/v1/health', { action: 'purge_cache' })
  })

  return (
    <div className="grid gap-4">
      <div className="text-lg font-semibold">System Health</div>
      <div className="rounded-xl border border-muted bg-white p-4">
        <div className="text-sm text-muted-foreground">Status</div>
        <div className="text-lg font-semibold">{data?.status || 'Unknown'}</div>
        <div className="mt-2 text-xs text-muted-foreground">Cache: {data?.cache || 'Warm'}</div>
        <button
          onClick={() => purgeMutation.mutate()}
          className="mt-3 rounded-lg bg-accent px-3 py-2 text-sm text-white"
        >
          Purge Cache
        </button>
      </div>
    </div>
  )
}

export default SystemPage
