export * from './auth'
export * from './orders'
export * from './customers'
export * from './dashboard'

// Общие типы
export type Locale = 'ru' | 'en'

export type Theme = 'light' | 'dark'

export type DateRange = {
  from: Date
  to: Date
}

export type FilterOption = {
  value: string
  label: string
}

export type SortDirection = 'asc' | 'desc'

export type PaginationState = {
  page: number
  pageSize: number
  total: number
}
