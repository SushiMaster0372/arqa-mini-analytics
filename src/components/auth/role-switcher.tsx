'use client'

import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Shield, Eye, Users } from 'lucide-react'
import { useAuth } from '@/contexts/auth-context'
import { UserRole } from '@/types'
import { useToast } from '@/hooks/use-toast'

export function RoleSwitcher() {
  const { role, switchRole, user } = useAuth()
  const { toast } = useToast()

  const roles = [
    {
      value: 'admin' as UserRole,
      label: 'Администратор',
      labelEn: 'Administrator',
      description: 'Полный доступ ко всем функциям',
      descriptionEn: 'Full access to all features',
      icon: Shield,
      permissions: [
        'Просмотр и изменение заказов',
        'Управление клиентами',
        'Экспорт данных',
        'Все настройки системы',
      ],
    },
    {
      value: 'viewer' as UserRole,
      label: 'Наблюдатель',
      labelEn: 'Viewer',
      description: 'Только просмотр данных',
      descriptionEn: 'View-only access',
      icon: Eye,
      permissions: [
        'Просмотр заказов и клиентов',
        'Просмотр аналитики',
        'Экспорт данных',
        'Без права изменения',
      ],
    },
  ]

  const handleRoleChange = (newRole: string) => {
    const roleValue = newRole as UserRole
    switchRole(roleValue)

    const roleConfig = roles.find((r) => r.value === roleValue)
    toast({
      title: 'Роль изменена',
      description: `Активирована роль: ${roleConfig?.label}`,
    })
  }

  const currentRole = roles.find((r) => r.value === role)

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            Управление ролями
          </CardTitle>
          <CardDescription>
            Переключение между ролями для демонстрации различных уровней доступа
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Текущая роль</p>
              <p className="text-sm text-muted-foreground">
                Пользователь: {user?.name || 'Неизвестен'}
              </p>
            </div>
            <Badge variant={role === 'admin' ? 'default' : 'secondary'}>
              {currentRole?.label}
            </Badge>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Выбрать роль</label>
            <Select value={role} onValueChange={handleRoleChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roles.map((roleOption) => {
                  const Icon = roleOption.icon
                  return (
                    <SelectItem key={roleOption.value} value={roleOption.value}>
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        <div>
                          <div className="font-medium">{roleOption.label}</div>
                          <div className="text-xs text-muted-foreground">
                            {roleOption.description}
                          </div>
                        </div>
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Информация о текущей роли */}
      {currentRole && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <currentRole.icon className="w-5 h-5" />
              {currentRole.label}
            </CardTitle>
            <CardDescription>{currentRole.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div>
              <p className="text-sm font-medium mb-2">Доступные функции:</p>
              <ul className="text-sm space-y-1">
                {currentRole.permissions.map((permission, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {permission}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
