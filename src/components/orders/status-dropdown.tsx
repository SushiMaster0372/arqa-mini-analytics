'use client'

import React from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  ChevronDown,
  Clock,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Component,
} from 'lucide-react'
import { OrderStatus } from '@/types'
import { ORDER_STATUSES } from '@/lib/constants'

interface StatusDropdownProps {
  currentStatus: OrderStatus
  onStatusChange: (status: OrderStatus) => void
  disabled?: boolean
}

// Иконки для статусов
const statusIcons = {
  new: Clock,
  processing: Package,
  shipped: Truck,
  delivered: CheckCircle,
  cancelled: XCircle,
}

export function StatusDropdown({
  currentStatus,
  onStatusChange,
  disabled,
}: StatusDropdownProps) {
  const currentStatusConfig = ORDER_STATUSES.find(
    (s) => s.value === currentStatus
  )

  // Определяем доступные переходы статусов
  const getAvailableStatuses = (current: OrderStatus): OrderStatus[] => {
    switch (current) {
      case 'new':
        return ['processing', 'cancelled']
      case 'processing':
        return ['shipped', 'cancelled']
      case 'shipped':
        return ['delivered']
      case 'delivered':
        return [] // Финальный статус
      case 'cancelled':
        return [] // Финальный статус
      default:
        return []
    }
  }

  const availableStatuses = getAvailableStatuses(currentStatus)
  const isStatusChangeable = availableStatuses.length > 0 && !disabled

  const getStatusBadgeVariant = (color: string) => {
    const variants: Record<string, any> = {
      blue: 'default',
      yellow: 'secondary',
      purple: 'secondary',
      green: 'default',
      red: 'destructive',
    }
    return variants[color] || 'secondary'
  }

  const getStatusBadgeClass = (color: string) => {
    switch (color) {
      case 'green':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'yellow':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      case 'purple':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
      case 'blue':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      default:
        return ''
    }
  }

  const StatusIconComponent = statusIcons[currentStatus]

  if (!isStatusChangeable) {
    // Если статус нельзя изменить, показываем обычный badge
    return (
      <Badge
        variant={getStatusBadgeVariant(currentStatusConfig?.color || 'blue')}
        className={getStatusBadgeClass(currentStatusConfig?.color || 'blue')}
      >
        <StatusIconComponent className="h-3 w-3 mr-1" />
        {currentStatusConfig?.label || currentStatus}
      </Badge>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-auto p-0"
          disabled={disabled}
        >
          <Badge
            variant={getStatusBadgeVariant(
              currentStatusConfig?.color || 'blue'
            )}
            className={`${getStatusBadgeClass(currentStatusConfig?.color || 'blue')} hover:opacity-80 cursor-pointer`}
          >
            <StatusIconComponent className="h-3 w-3 mr-1" />
            {currentStatusConfig?.label || currentStatus}
            <ChevronDown className="h-3 w-3 ml-1" />
          </Badge>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" className="w-48">
        <div className="px-2 py-1.5 text-sm font-semibold text-gray-900 dark:text-gray-100">
          Изменить статус
        </div>
        <DropdownMenuSeparator />

        {availableStatuses.map((status) => {
          const statusConfig = ORDER_STATUSES.find((s) => s.value === status)
          if (!statusConfig) return null

          const StatusIcon = statusIcons[status]

          return (
            <DropdownMenuItem
              key={status}
              onClick={() => onStatusChange(status)}
              className="cursor-pointer"
            >
              <div className="flex items-center space-x-2">
                <StatusIcon className="h-4 w-4" />
                <span>{statusConfig.label}</span>
              </div>
            </DropdownMenuItem>
          )
        })}

        {availableStatuses.length === 0 && (
          <DropdownMenuItem disabled>
            <span className="text-gray-500">Нет доступных переходов</span>
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Компонент для отображения истории изменений статуса (для будущего использования)
export function StatusHistory({
  statuses,
}: {
  statuses: Array<{ status: OrderStatus; date: string; user?: string }>
}) {
  return (
    <div className="space-y-2">
      <h4 className="text-sm font-medium">История статусов</h4>
      <div className="space-y-1">
        {statuses.map((item, index) => {
          const statusConfig = ORDER_STATUSES.find(
            (s) => s.value === item.status
          )
          const StatusIcon = statusIcons[item.status]

          return (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <StatusIcon className="h-3 w-3" />
              <span>{statusConfig?.label}</span>
              <span className="text-gray-500">•</span>
              <span className="text-gray-500">{item.date}</span>
              {item.user && (
                <>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-500">{item.user}</span>
                </>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
