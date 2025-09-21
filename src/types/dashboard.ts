import { OrderChannel } from './orders'

export type DashboardMetrics = {
  revenue: number
  orders: number
  aov: number // Average Order Value
  conversionRate: number
  previousPeriod?: {
    revenue: number
    orders: number
    aov: number
    conversionRate: number
  }
}

export type ChartDataPoint = {
  date: string
  revenue: number
  orders: number
}

export type DashboardFilters = {
  dateRange: {
    from: Date
    to: Date
  }
  channel?: OrderChannel[]
  city?: string[]
  preset?: 'last7days' | 'last30days' | 'qtd' | 'ytd' | 'custom'
}

export type MetricCard = {
  title: string
  value: string | number
  previousValue?: string | number
  change?: number
  trend?: 'up' | 'down' | 'neutral'
  icon?: string
}

export type ExportData = {
  date: string
  revenue: number
  orders: number
  aov: number
}
