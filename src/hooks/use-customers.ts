import { useQuery } from '@tanstack/react-query'
import { customersApi } from '@/lib/api'
import { CustomerFilters } from '@/types'

// Query keys
const QUERY_KEYS = {
  customers: ['customers'] as const,
  customer: (id: string) => ['customers', id] as const,
  customerOrders: (id: string) => ['customers', id, 'orders'] as const,
}

// Хук для получения списка клиентов
export function useCustomers(filters?: CustomerFilters) {
  return useQuery({
    queryKey: [...QUERY_KEYS.customers, filters],
    queryFn: () => customersApi.getCustomers(filters),
    staleTime: 2 * 60 * 1000, // 2 минуты
  })
}

// Хук для получения конкретного клиента
export function useCustomer(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.customer(id),
    queryFn: () => customersApi.getCustomer(id),
    enabled: !!id,
  })
}

// Хук для получения заказов клиента
export function useCustomerOrders(customerId: string) {
  return useQuery({
    queryKey: QUERY_KEYS.customerOrders(customerId),
    queryFn: () => customersApi.getCustomerOrders(customerId),
    enabled: !!customerId,
    staleTime: 1 * 60 * 1000, // 1 минута
  })
}
