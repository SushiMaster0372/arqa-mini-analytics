export type Customer = {
  id: string
  name: string
  email: string
  city: string
  ltv: number // Lifetime Value
  ordersCount: number
  firstOrderDate: string
  lastOrderDate: string
  phone?: string
  avatar?: string
}

export type CustomerFilters = {
  city?: string[]
  search?: string
  ltvRange?: {
    min: number
    max: number
  }
}

export type CustomerSort = {
  field: keyof Pick<Customer, 'name' | 'ltv' | 'ordersCount' | 'lastOrderDate'>
  direction: 'asc' | 'desc'
}

export type CustomerOrderSummary = {
  orderId: string
  date: string
  total: number
  status: string
}
