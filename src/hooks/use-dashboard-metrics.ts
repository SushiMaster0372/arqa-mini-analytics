import { useQuery } from '@tanstack/react-query'
import { analyticsApi } from '@/lib/api'
import { DashboardFilters } from '@/types'

// Query keys
const QUERY_KEYS = {
  dashboardMetrics: ['dashboard', 'metrics'] as const,
  chartData: ['dashboard', 'chart'] as const,
}

// Хук для получения метрик дашборда
export function useDashboardMetrics(
  filters?: Pick<DashboardFilters, 'dateRange'>
) {
  return useQuery({
    queryKey: [...QUERY_KEYS.dashboardMetrics, filters],
    queryFn: () => analyticsApi.getDashboardMetrics(filters),
    staleTime: 1 * 60 * 1000, // 1 минута
    refetchInterval: 5 * 60 * 1000, // Обновляем каждые 5 минут
  })
}

// Хук для получения данных для графика
export function useChartData(filters?: Pick<DashboardFilters, 'dateRange'>) {
  return useQuery({
    queryKey: [...QUERY_KEYS.chartData, filters],
    queryFn: () => analyticsApi.getChartData(filters),
    staleTime: 2 * 60 * 1000, // 2 минуты
  })
}

// Комбинированный хук для всех данных дашборда
export function useDashboardData(
  filters?: Pick<DashboardFilters, 'dateRange'>
) {
  const metrics = useDashboardMetrics(filters)
  const chartData = useChartData(filters)

  return {
    metrics,
    chartData,
    isLoading: metrics.isLoading || chartData.isLoading,
    isError: metrics.isError || chartData.isError,
    error: metrics.error || chartData.error,
  }
}
