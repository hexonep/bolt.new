import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { modeRegistry } from './registry'
import { api } from '../core/api/client'
import { Head } from '../seo/Head'
import { NavShell } from '../layout-engine/NavModels'

const ModeLanding = () => {
  const { mode } = useParams()
  const registry = mode && modeRegistry[mode as keyof typeof modeRegistry]
  const Landing = registry?.landing
  const { data } = useQuery({
    queryKey: ['content', mode],
    queryFn: () => api.get<{ meta?: { title?: string; description?: string } }>(`/os/v1/content?mode=${mode}`)
  })

  if (!Landing) {
    return <div className="p-6">Mode not found</div>
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 p-6">
      <Head title={data?.meta?.title} description={data?.meta?.description} path={`/mode/${mode}`} />
      <NavShell>
        <Landing />
      </NavShell>
    </div>
  )
}

export default ModeLanding
