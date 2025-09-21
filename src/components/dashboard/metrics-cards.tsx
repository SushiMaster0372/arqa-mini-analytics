'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Calculator,
  Target,
  Minus,
} from 'lucide-react'
import { DashboardMetrics } from '@/types'
import {
  formatCurrency,
  formatNumber,
  calculatePercentageChange,
} from '@/lib/utils'
import { cn } from '@/lib/utils'

interface MetricsCardsProps {
  metrics: DashboardMetrics
  isLoading?: boolean
}

interface MetricCardProps {
  title: string
  value: string
  icon: React.ComponentType<{ className?: string }>
  change?: number
  trend?: 'up' | 'down' | 'neutral'
  isLoading?: boolean
}

function MetricCard({
  title,
  value,
  icon: Icon,
  change,
  trend,
  isLoading,
}: MetricCardProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-24" />
          </CardTitle>
          <div className="h-4 w-4 bg-gray-200 rounded animate-pulse" />
        </CardHeader>
        <CardContent>
          <div className="h-8 bg-gray-200 rounded animate-pulse w-32 mb-1" />
          <div className="h-3 bg-gray-200 rounded animate-pulse w-20" />
        </CardContent>
      </Card>
    )
  }

  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-3 w-3" />
      case 'down':
        return <TrendingDown className="h-3 w-3" />
      default:
        return <Minus className="h-3 w-3" />
    }
  }

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green-600 bg-green-100'
      case 'down':
        return 'text-red-600 bg-red-100'
      default:
        return 'text-gray-600 bg-gray-100'
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {change !== undefined && (
          <div className="flex items-center space-x-1 mt-1">
            <Badge
              variant="secondary"
              className={cn('text-xs', getTrendColor())}
            >
              {getTrendIcon()}
              <span className="ml-1">{Math.abs(change).toFixed(1)}%</span>
            </Badge>
            <span className="text-xs text-muted-foreground">
              к предыдущему периоду
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export function MetricsCards({ metrics, isLoading }: MetricsCardsProps) {
  // Вычисляем тренды по сравнению с предыдущим периодом
  const getMetricData = () => {
    if (!metrics.previousPeriod) {
      return {
        revenueChange: undefined,
        revenueTrend: 'neutral' as const,
        ordersChange: undefined,
        ordersTrend: 'neutral' as const,
        aovChange: undefined,
        aovTrend: 'neutral' as const,
        conversionChange: undefined,
        conversionTrend: 'neutral' as const,
      }
    }

    const revenueChange = calculatePercentageChange(
      metrics.revenue,
      metrics.previousPeriod.revenue
    )
    const ordersChange = calculatePercentageChange(
      metrics.orders,
      metrics.previousPeriod.orders
    )
    const aovChange = calculatePercentageChange(
      metrics.aov,
      metrics.previousPeriod.aov
    )
    const conversionChange = calculatePercentageChange(
      metrics.conversionRate,
      metrics.previousPeriod.conversionRate
    )

    return {
      revenueChange,
      revenueTrend:
        revenueChange > 0 ? 'up' : revenueChange < 0 ? 'down' : 'neutral',
      ordersChange,
      ordersTrend:
        ordersChange > 0 ? 'up' : ordersChange < 0 ? 'down' : 'neutral',
      aovChange,
      aovTrend: aovChange > 0 ? 'up' : aovChange < 0 ? 'down' : 'neutral',
      conversionChange,
      conversionTrend:
        conversionChange > 0 ? 'up' : conversionChange < 0 ? 'down' : 'neutral',
    }
  }

  const trends = getMetricData()

  const metricsConfig = [
    {
      title: 'Выручка',
      value: formatCurrency(metrics?.revenue || 0),
      icon: DollarSign,
      change: trends.revenueChange,
      trend: trends.revenueTrend,
    },
    {
      title: 'Заказы',
      value: formatNumber(metrics?.orders || 0),
      icon: ShoppingCart,
      change: trends.ordersChange,
      trend: trends.ordersTrend,
    },
    {
      title: 'Средний чек (AOV)',
      value: formatCurrency(metrics?.aov || 0),
      icon: Calculator,
      change: trends.aovChange,
      trend: trends.aovTrend,
    },
    {
      title: 'Конверсия',
      value: `${(metrics?.conversionRate || 0).toFixed(1)}%`,
      icon: Target,
      change: trends.conversionChange,
      trend: trends.conversionTrend,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metricsConfig.map((metric) => (
        <MetricCard
          key={metric.title}
          {...(metric as MetricCardProps)}
          isLoading={isLoading}
        />
      ))}
    </div>
  )
}
