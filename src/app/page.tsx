'use client'

import { MainLayout } from '@/components/layout/main-layout'
import { MetricsCards } from '@/components/dashboard/metrics-cards'
import { RevenueChart } from '@/components/dashboard/revenue-chart'
import { FiltersPanel } from '@/components/dashboard/filters-panel'
import { useDashboardData } from '@/hooks/use-dashboard-metrics'
import { useDashboardFilters } from '@/hooks/use-filters'

export default function HomePage() {
  const { filters, updateFilters, setPreset, setDateRange, resetFilters } =
    useDashboardFilters()
  const { metrics, chartData, isLoading, isError, error } =
    useDashboardData(filters)

  if (isError) {
    return (
      <MainLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Дашборд</h1>
            <p className="text-muted-foreground">
              Обзор ключевых метрик и показателей
            </p>
          </div>

          <div className="text-center p-8 border border-red-200 rounded-lg bg-red-50">
            <h3 className="text-lg font-medium text-red-800">
              Ошибка загрузки данных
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
          <h1 className="text-3xl font-bold">Дашборд</h1>
          <p className="text-muted-foreground">
            Обзор ключевых метрик и показателей
          </p>
        </div>

        {/* Панель фильтров */}
        <FiltersPanel
          filters={filters}
          onFiltersChange={updateFilters}
          onPresetChange={setPreset}
          onDateRangeChange={setDateRange}
          onResetFilters={resetFilters}
          chartData={chartData.data}
          isLoading={isLoading}
        />

        {/* Карточки метрик */}
        <MetricsCards
          metrics={
            metrics.data || { revenue: 0, orders: 0, aov: 0, conversionRate: 0 }
          }
          isLoading={metrics.isLoading}
        />

        {/* График выручки */}
        <RevenueChart
          data={chartData.data || []}
          isLoading={chartData.isLoading}
        />
      </div>
    </MainLayout>
  )
}
