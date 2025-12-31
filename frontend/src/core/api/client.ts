export type ApiConfig = {
  baseUrl: string
  nonce?: string
}

export type ApiError = {
  message: string
  status: number
}

const defaultConfig: ApiConfig = {
  baseUrl: '/wp-json'
}

let currentConfig = defaultConfig

export const setApiConfig = (config: Partial<ApiConfig>) => {
  currentConfig = { ...currentConfig, ...config }
}

const headers = () => {
  const base: Record<string, string> = {
    'Content-Type': 'application/json'
  }
  if (currentConfig.nonce) {
    base['X-WP-Nonce'] = currentConfig.nonce
  }
  return base
}

const request = async <T>(path: string, options?: RequestInit): Promise<T> => {
  const res = await fetch(`${currentConfig.baseUrl}${path}`, {
    credentials: 'include',
    headers: headers(),
    ...options
  })
  if (!res.ok) {
    const message = await res.text()
    throw { message, status: res.status } satisfies ApiError
  }
  return res.json() as Promise<T>
}

export const api = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, {
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined
    })
}
