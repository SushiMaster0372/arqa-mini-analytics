export type OrderStatus =
  | 'new'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export type OrderChannel = 'web' | 'mobile' | 'offline'

export type OrderItem = {
  sku: string
  name: string
  quantity: number
  price: number
  total: number
}

export type Order = {
  id: string
  date: string
  customerId: string
  customerName: string
  city: string
  channel: OrderChannel
  status: OrderStatus
  total: number
  items: OrderItem[]
  comment?: string
  createdAt: string
  updatedAt: string
}

export type OrderFilters = {
  dateRange?: {
    from: Date
    to: Date
  }
  status?: OrderStatus[]
  channel?: OrderChannel[]
  city?: string[]
  search?: string
}

export type OrderSort = {
  field: keyof Pick<Order, 'date' | 'total' | 'status' | 'customerName'>
  direction: 'asc' | 'desc'
}
