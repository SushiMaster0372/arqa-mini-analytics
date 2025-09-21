'use client'

import React from 'react'
import { useAuth } from '@/contexts/auth-context'
import { UserRole, Permission } from '@/types'

interface RoleGuardProps {
  children: React.ReactNode
  roles?: UserRole[]
  permissions?: Permission[]
  fallback?: React.ReactNode
  requireAll?: boolean // Требовать все роли/права или хотя бы одну
}

export function RoleGuard({
  children,
  roles,
  permissions,
  fallback = null,
  requireAll = false,
}: RoleGuardProps) {
  const { role, hasPermission } = useAuth()

  // Проверка ролей
  const hasRequiredRole = () => {
    if (!roles || roles.length === 0) return true

    if (requireAll) {
      return roles.includes(role)
    } else {
      return roles.includes(role)
    }
  }

  // Проверка прав доступа
  const hasRequiredPermissions = () => {
    if (!permissions || permissions.length === 0) return true

    if (requireAll) {
      return permissions.every((permission) => hasPermission(permission))
    } else {
      return permissions.some((permission) => hasPermission(permission))
    }
  }

  const canRender = hasRequiredRole() && hasRequiredPermissions()

  return canRender ? <>{children}</> : <>{fallback}</>
}

// Хук для удобной проверки прав в компонентах
export function usePermissions() {
  const { hasPermission, role } = useAuth()

  return {
    hasPermission,
    role,
    canEditOrders: hasPermission('orders:edit'),
    canDeleteOrders: hasPermission('orders:delete'),
    canEditCustomers: hasPermission('customers:edit'),
    canDeleteCustomers: hasPermission('customers:delete'),
    canExportData: hasPermission('export:data'),
    isAdmin: role === 'admin',
    isViewer: role === 'viewer',
  }
}
