'use client'

import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import {
  User,
  MapPin,
  Calendar,
  Package,
  CreditCard,
  MessageSquare,
  ShoppingBag,
} from 'lucide-react'
import { Order } from '@/types'
import { formatCurrency, formatDate, formatDateTime } from '@/lib/utils'
import { ORDER_STATUSES } from '@/lib/constants'

interface OrderDetailsDialogProps {
  order: Order | null
  isOpen: boolean
  onClose: () => void
}

export function OrderDetailsDialog({
  order,
  isOpen,
  onClose,
}: OrderDetailsDialogProps) {
  if (!order) return null

  const statusConfig = ORDER_STATUSES.find((s) => s.value === order.status)

  const getStatusBadge = () => {
    if (!statusConfig) return <Badge variant="secondary">{order.status}</Badge>

    const variants: Record<string, any> = {
      blue: 'default',
      yellow: 'secondary',
      purple: 'secondary',
      green: 'default',
      red: 'destructive',
    }

    const className =
      statusConfig.color === 'green'
        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
        : statusConfig.color === 'yellow'
          ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
          : ''

    return (
      <Badge
        variant={variants[statusConfig.color] || 'secondary'}
        className={className}
      >
        {statusConfig.label}
      </Badge>
    )
  }

  const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Package className="h-5 w-5" />
            <span>Детали заказа {order.id}</span>
          </DialogTitle>
          <DialogDescription>
            Полная информация о заказе и его составе
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Основная информация */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center space-x-2">
                  <ShoppingBag className="h-4 w-4" />
                  <span>Информация о заказе</span>
                </span>
                {getStatusBadge()}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium">Клиент</p>
                    <p className="text-sm text-gray-600">
                      {order.customerName}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium">Город</p>
                    <p className="text-sm text-gray-600">{order.city}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium">Дата заказа</p>
                    <p className="text-sm text-gray-600">
                      {formatDate(order.date)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <CreditCard className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-sm font-medium">Канал</p>
                    <p className="text-sm text-gray-600 capitalize">
                      {order.channel}
                    </p>
                  </div>
                </div>
              </div>

              {order.comment && (
                <>
                  <Separator />
                  <div className="flex items-start space-x-2">
                    <MessageSquare className="h-4 w-4 text-gray-500 mt-1" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">Комментарий</p>
                      <p className="text-sm text-gray-600 bg-gray-50 dark:bg-gray-800 p-2 rounded">
                        {order.comment}
                      </p>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Состав заказа */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Состав заказа</span>
                <Badge variant="secondary">
                  {totalItems}{' '}
                  {totalItems === 1
                    ? 'товар'
                    : totalItems < 5
                      ? 'товара'
                      : 'товаров'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {order.items.map((item, index) => (
                  <div
                    key={item.sku}
                    className={`flex items-center justify-between p-3 rounded-lg border ${
                      index % 2 === 0
                        ? 'bg-gray-50 dark:bg-gray-800'
                        : 'bg-white dark:bg-gray-900'
                    }`}
                  >
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-600">SKU: {item.sku}</p>
                    </div>

                    <div className="flex items-center space-x-4 text-sm">
                      <div className="text-center">
                        <p className="font-medium">
                          {formatCurrency(item.price)}
                        </p>
                        <p className="text-gray-600">цена</p>
                      </div>

                      <div className="text-center">
                        <p className="font-medium">
                          {formatCurrency(item.total)}
                        </p>
                        <p className="text-gray-600">сумма</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              {/* Итоговые суммы */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Количество позиций:</span>
                  <span>{order.items.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Общее количество товаров:</span>
                  <span>{totalItems}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Итого к оплате:</span>
                  <span>{formatCurrency(order.total)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Техническая информация */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Техническая информация</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="font-medium text-gray-600">Создан:</p>
                  <p>{formatDateTime(order.createdAt)}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-600">Обновлен:</p>
                  <p>{formatDateTime(order.updatedAt)}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-600">ID клиента:</p>
                  <p className="font-mono">{order.customerId}</p>
                </div>
                <div>
                  <p className="font-medium text-gray-600">ID заказа:</p>
                  <p className="font-mono">{order.id}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
