import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { ordersApi } from '@/lib/api'
import { Order, OrderFilters, OrderStatus } from '@/types'
import { useToast } from '@/hooks/use-toast'

// Query keys
const QUERY_KEYS = {
  orders: ['orders'] as const,
  order: (id: string) => ['orders', id] as const,
}

// Хук для получения списка заказов
export function useOrders(filters?: OrderFilters) {
  return useQuery({
    queryKey: [...QUERY_KEYS.orders, filters],
    queryFn: () => ordersApi.getOrders(filters),
    staleTime: 30 * 1000, // 30 секунд
  })
}

// Хук для получения конкретного заказа
export function useOrder(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.order(id),
    queryFn: () => ordersApi.getOrder(id),
    enabled: !!id,
  })
}

// Хук для обновления статуса заказа
export function useUpdateOrderStatus() {
  const queryClient = useQueryClient()
  const { toast } = useToast()

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: OrderStatus }) =>
      ordersApi.updateOrderStatus(id, status),
    onSuccess: (updatedOrder) => {
      // Обновляем кэш списка заказов
      queryClient.setQueriesData(
        { queryKey: QUERY_KEYS.orders },
        (oldData: Order[] | undefined) => {
          if (!oldData) return oldData
          return oldData.map((order) =>
            order.id === updatedOrder.id ? updatedOrder : order
          )
        }
      )

      // Обновляем кэш конкретного заказа
      queryClient.setQueryData(QUERY_KEYS.order(updatedOrder.id), updatedOrder)

      toast({
        title: 'Статус обновлен',
        description: `Заказ ${updatedOrder.id} обновлен до статуса: ${getStatusLabel(updatedOrder.status)}`,
      })
    },
    onError: (error) => {
      toast({
        title: 'Ошибка',
        description: 'Не удалось обновить статус заказа',
        variant: 'destructive',
      })
    },
  })
}

// Утилитарная функция для получения локализованного названия статуса
function getStatusLabel(status: OrderStatus): string {
  const labels = {
    new: 'Новый',
    processing: 'Обработка',
    shipped: 'Отправлен',
    delivered: 'Доставлен',
    cancelled: 'Отменен',
  }
  return labels[status] || status
}

// Хук для предзагрузки заказа (для оптимизации UX)
export function usePrefetchOrder() {
  const queryClient = useQueryClient()

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: QUERY_KEYS.order(id),
      queryFn: () => ordersApi.getOrder(id),
      staleTime: 5 * 60 * 1000, // 5 минут
    })
  }
}
