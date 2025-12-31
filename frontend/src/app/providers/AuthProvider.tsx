import { ReactNode, createContext, useContext } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api } from '../../core/api/client'

export type User = {
  id: number
  name: string
  capabilities: string[]
}

const AuthContext = createContext<User | null>(null)

export const useAuth = () => useContext(AuthContext)

type Props = {
  children: ReactNode
}

export const AuthProvider = ({ children }: Props) => {
  const { data } = useQuery({
    queryKey: ['me'],
    queryFn: () => api.get<User>('/os/v1/me')
  })

  return <AuthContext.Provider value={data || null}>{children}</AuthContext.Provider>
}
