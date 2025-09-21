'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { OrdersTable } from '@/components/orders/orders-table'
import { useOrders, useUpdateOrderStatus } from '@/hooks/use-orders'
import { useOrderFilters } from '@/hooks/use-filters'
import { OrderStatus } from '@/types'

export default function OrdersPage() {
  const { filters } = useOrderFilters()
  const { data: orders, isLoading, isError, error } = useOrders(filters)
  const updateOrderStatusMutation = useUpdateOrderStatus()

  const handleStatusUpdate = (orderId: string, status: string) => {
    updateOrderStatusMutation.mutate({
      id: orderId,
      status: status as OrderStatus,
    })
  }

  if (isError) {
    return (
      <MainLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Заказы</h1>
            <p className="text-muted-foreground">
              Управление заказами и их статусами
            </p>
          </div>

          <div className="text-center p-8 border border-red-200 rounded-lg bg-red-50">
            <h3 className="text-lg font-medium text-red-800">
              Ошибка загрузки заказов
            </h3>
            <p className="text-sm text-red-600 mt-2">
              {error?.message || 'Произошла неизвестная ошибка'}
            </p>
          </div>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Заказы</h1>
          <p className="text-muted-foreground">
            Управление заказами и их статусами
          </p>
        </div>

        <OrdersTable
          orders={orders || []}
          isLoading={isLoading}
          onStatusUpdate={handleStatusUpdate}
        />
      </div>
    </MainLayout>
  )
}
