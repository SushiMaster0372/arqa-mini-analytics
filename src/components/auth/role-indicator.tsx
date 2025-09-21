'use client'

import React from 'react'
import { Badge } from '@/components/ui/badge'
import { Shield, Eye } from 'lucide-react'
import { useAuth } from '@/contexts/auth-context'

interface RoleIndicatorProps {
  variant?: 'default' | 'compact'
  className?: string
}

export function RoleIndicator({
  variant = 'default',
  className,
}: RoleIndicatorProps) {
  const { role, user } = useAuth()

  const getRoleConfig = () => {
    switch (role) {
      case 'admin':
        return {
          label: 'Администратор',
          labelEn: 'Admin',
          icon: Shield,
          variant: 'default' as const,
          className:
            'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
        }
      case 'viewer':
        return {
          label: 'Наблюдатель',
          labelEn: 'Viewer',
          icon: Eye,
          variant: 'secondary' as const,
          className:
            'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
        }
      default:
        return {
          label: 'Неизвестно',
          labelEn: 'Unknown',
          icon: Shield,
          variant: 'destructive' as const,
          className: '',
        }
    }
  }

  const config = getRoleConfig()
  const Icon = config.icon

  if (variant === 'compact') {
    return (
      <Badge
        variant={config.variant}
        className={`${config.className} ${className}`}
      >
        <Icon className="w-3 h-3 mr-1" />
        {config.labelEn}
      </Badge>
    )
  }

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <Badge variant={config.variant} className={config.className}>
        <Icon className="w-3 h-3 mr-1" />
        {config.label}
      </Badge>
      {user && (
        <span className="text-sm text-muted-foreground">{user.name}</span>
      )}
    </div>
  )
}
