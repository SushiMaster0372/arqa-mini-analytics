export type UserRole = 'admin' | 'viewer'

export type User = {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

export type AuthState = {
  user: User | null
  role: UserRole
  isAuthenticated: boolean
}

export type AuthContextType = {
  user: User | null
  role: UserRole
  isAuthenticated: boolean
  login: (user: User) => void
  logout: () => void
  switchRole: (role: UserRole) => void
  hasPermission: (permission: Permission) => boolean
}

export type Permission =
  | 'orders:edit'
  | 'orders:delete'
  | 'customers:edit'
  | 'customers:delete'
  | 'export:data'
