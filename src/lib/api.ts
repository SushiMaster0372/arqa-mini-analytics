import {
  Order,
  Customer,
  OrderFilters,
  CustomerFilters,
  OrderStatus,
} from '@/types'
import ordersData from '@/data/orders.json'
import customersData from '@/data/customers.json'

// Симуляция задержки API
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// API для заказов
export const ordersApi = {
  async getOrders(filters?: OrderFilters): Promise<Order[]> {
    await delay(300) // Имитация задержки сети

    let orders = [...ordersData.orders] as Order[]

    // Применяем фильтры
    if (filters) {
      if (filters.dateRange) {
        const { from, to } = filters.dateRange
        orders = orders.filter((order) => {
          const orderDate = new Date(order.date)
          return orderDate >= from && orderDate <= to
        })
      }

      if (filters.status && filters.status.length > 0) {
        orders = orders.filter((order) =>
          filters.status!.includes(order.status)
        )
      }

      if (filters.channel && filters.channel.length > 0) {
        orders = orders.filter((order) =>
          filters.channel!.includes(order.channel)
        )
      }

      if (filters.city && filters.city.length > 0) {
        orders = orders.filter((order) => filters.city!.includes(order.city))
      }

      if (filters.search) {
        const search = filters.search.toLowerCase()
        orders = orders.filter(
          (order) =>
            order.id.toLowerCase().includes(search) ||
            order.customerName.toLowerCase().includes(search) ||
            order.city.toLowerCase().includes(search)
        )
      }
    }

    return orders.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )
  },

  async getOrder(id: string): Promise<Order | null> {
    await delay(200)
    return (ordersData.orders.find((order) => order.id === id) as Order) || null
  },

  async updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
    await delay(500)

    // В реальном приложении здесь был бы API вызов
    const order = ordersData.orders.find((o) => o.id === id) as Order
    if (!order) {
      throw new Error('Order not found')
    }

    // Обновляем статус (в памяти для демо)
    order.status = status
    order.updatedAt = new Date().toISOString()

    return order
  },
}

// API для клиентов
export const customersApi = {
  async getCustomers(filters?: CustomerFilters): Promise<Customer[]> {
    await delay(300)

    let customers = [...customersData.customers] as Customer[]

    // Применяем фильтры
    if (filters) {
      if (filters.city && filters.city.length > 0) {
        customers = customers.filter((customer) =>
          filters.city!.includes(customer.city)
        )
      }

      if (filters.search) {
        const search = filters.search.toLowerCase()
        customers = customers.filter(
          (customer) =>
            customer.name.toLowerCase().includes(search) ||
            customer.email.toLowerCase().includes(search) ||
            customer.city.toLowerCase().includes(search)
        )
      }

      if (filters.ltvRange) {
        const { min, max } = filters.ltvRange
        customers = customers.filter(
          (customer) => customer.ltv >= min && customer.ltv <= max
        )
      }
    }

    return customers.sort((a, b) => b.ltv - a.ltv)
  },

  async getCustomer(id: string): Promise<Customer | null> {
    await delay(200)
    return (
      (customersData.customers.find(
        (customer) => customer.id === id
      ) as Customer) || null
    )
  },

  async getCustomerOrders(customerId: string): Promise<Order[]> {
    await delay(300)
    return ordersData.orders.filter(
      (order) => order.customerId === customerId
    ) as Order[]
  },
}

// API для аналитики
export const analyticsApi = {
  async getDashboardMetrics(filters?: {
    dateRange?: { from: Date; to: Date }
  }) {
    await delay(400)

    // Получаем заказы с фильтрами
    const orders = await ordersApi.getOrders(filters)

    // Вычисляем метрики
    const completedOrders = orders.filter((order) =>
      ['delivered', 'shipped'].includes(order.status)
    )

    const revenue = completedOrders.reduce((sum, order) => sum + order.total, 0)
    const ordersCount = completedOrders.length
    const aov = ordersCount > 0 ? revenue / ordersCount : 0

    // Примерная конверсия (в реальности будет из других данных)
    const totalVisits = ordersCount * 10 // Условно
    const conversionRate =
      totalVisits > 0 ? (ordersCount / totalVisits) * 100 : 0

    return {
      revenue,
      orders: ordersCount,
      aov,
      conversionRate: Number(conversionRate.toFixed(2)),
    }
  },

  async getChartData(filters?: { dateRange?: { from: Date; to: Date } }) {
    await delay(300)

    const orders = await ordersApi.getOrders(filters)

    // Группируем по датам
    const dateGroups: Record<string, { revenue: number; orders: number }> = {}

    orders.forEach((order) => {
      if (['delivered', 'shipped'].includes(order.status)) {
        const date = order.date
        if (!dateGroups[date]) {
          dateGroups[date] = { revenue: 0, orders: 0 }
        }
        dateGroups[date].revenue += order.total
        dateGroups[date].orders += 1
      }
    })

    // Конвертируем в массив и сортируем
    return Object.entries(dateGroups)
      .map(([date, data]) => ({
        date,
        revenue: data.revenue,
        orders: data.orders,
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  },
}
