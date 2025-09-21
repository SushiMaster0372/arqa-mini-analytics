'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { User, UserRole, AuthContextType, Permission } from '@/types'
import usersData from '@/data/users.json'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  admin: [
    'orders:edit',
    'orders:delete',
    'customers:edit',
    'customers:delete',
    'export:data',
  ],
  viewer: ['export:data'],
}

const STORAGE_KEYS = {
  USER: 'arqa-auth-user',
  ROLE: 'arqa-auth-role',
}

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [role, setRole] = useState<UserRole>('admin') // По умолчанию админ для демо

  // Загружаем данные из localStorage при инициализации
  useEffect(() => {
    const savedUser = localStorage.getItem(STORAGE_KEYS.USER)
    const savedRole = localStorage.getItem(STORAGE_KEYS.ROLE)

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error('Failed to parse saved user:', error)
        localStorage.removeItem(STORAGE_KEYS.USER)
      }
    }

    if (savedRole && (savedRole === 'admin' || savedRole === 'viewer')) {
      setRole(savedRole as UserRole)
    }

    // Если нет сохраненного пользователя, автоматически логинимся как админ для демо
    if (!savedUser) {
      const adminUser = usersData.users.find((u) => u.role === 'admin')
      if (adminUser) {
        const user: User = {
          id: adminUser.id,
          name: adminUser.name,
          email: adminUser.email,
          role: adminUser.role as UserRole,
        }
        setUser(user)
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
      }
    }
  }, [])

  // Сохраняем изменения в localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
    }
    localStorage.setItem(STORAGE_KEYS.ROLE, role)
  }, [user, role])

  const login = (newUser: User) => {
    setUser(newUser)
    setRole(newUser.role)
  }

  const logout = () => {
    setUser(null)
    setRole('viewer')
    localStorage.removeItem(STORAGE_KEYS.USER)
    localStorage.removeItem(STORAGE_KEYS.ROLE)
  }

  const switchRole = (newRole: UserRole) => {
    setRole(newRole)

    // Обновляем роль у текущего пользователя
    if (user) {
      const updatedUser = { ...user, role: newRole }
      setUser(updatedUser)
    }
  }

  const hasPermission = (permission: Permission): boolean => {
    return ROLE_PERMISSIONS[role]?.includes(permission) || false
  }

  const value: AuthContextType = {
    user,
    role,
    isAuthenticated: !!user,
    login,
    logout,
    switchRole,
    hasPermission,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
