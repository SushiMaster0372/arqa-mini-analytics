'use client'

import React, { useEffect, useState } from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BarChart3, LineChart as LineChartIcon } from 'lucide-react'
import { ChartDataPoint } from '@/types'
import { formatCurrency, formatDate } from '@/lib/utils'

interface RevenueChartProps {
  data: ChartDataPoint[]
  isLoading?: boolean
}

type ChartType = 'line' | 'bar'

// Компонент загрузки
function ChartSkeleton() {
  const [heights, setHeights] = React.useState<number[]>([])

  useEffect(() => {
    setHeights(Array.from({ length: 7 }, () => Math.random() * 200 + 50))
  }, [])

  return (
    <div className="h-[350px] w-full flex items-center justify-center">
      <div className="space-y-4 w-full">
        <div className="flex justify-between">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="w-8 bg-gray-200 rounded animate-pulse"
              style={{ height: heights[i] ?? 100 }}
            />
          ))}
        </div>
        <div className="flex justify-between">
          {Array.from({ length: 7 }).map((_, i) => (
            <div
              key={i}
              className="h-4 w-12 bg-gray-200 rounded animate-pulse"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// Кастомный компонент Tooltip
function CustomTooltip({ active, payload, label }: any) {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
        <p className="font-medium text-gray-900">{formatDate(label)}</p>
        <div className="mt-1 space-y-1">
          <p className="text-sm">
            <span className="text-blue-600">●</span>
            <span className="ml-1">
              Выручка: {formatCurrency(data.revenue)}
            </span>
          </p>
          <p className="text-sm">
            <span className="text-green-600">●</span>
            <span className="ml-1">Заказы: {data.orders}</span>
          </p>
          {data.orders > 0 && (
            <p className="text-sm">
              <span className="text-gray-600">●</span>
              <span className="ml-1">
                AOV: {formatCurrency(data.revenue / data.orders)}
              </span>
            </p>
          )}
        </div>
      </div>
    )
  }
  return null
}

export function RevenueChart({ data, isLoading }: RevenueChartProps) {
  const [chartType, setChartType] = useState<ChartType>('line')

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>График выручки</span>
            <div className="h-6 w-20 bg-gray-200 rounded animate-pulse" />
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartSkeleton />
        </CardContent>
      </Card>
    )
  }

  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>График выручки</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[350px] flex items-center justify-center text-gray-500">
            <div className="text-center">
              <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>Нет данных для отображения</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Подготавливаем данные для графика
  const chartData = data.map((item) => ({
    date: formatDate(item.date, 'dd.MM'),
    fullDate: item.date,
    revenue: item.revenue,
    orders: item.orders,
  }))

  // Вычисляем статистику
  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0)
  const totalOrders = data.reduce((sum, item) => sum + item.orders, 0)
  const avgRevenue = data.length > 0 ? totalRevenue / data.length : 0

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <span>График выручки</span>
            <Badge variant="secondary" className="text-xs">
              {data.length} дней
            </Badge>
          </CardTitle>

          <div className="flex items-center space-x-2">
            <Button
              variant={chartType === 'line' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setChartType('line')}
            >
              <LineChartIcon className="h-4 w-4" />
            </Button>
            <Button
              variant={chartType === 'bar' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setChartType('bar')}
            >
              <BarChart3 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Мини-статистика */}
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <span>Всего: {formatCurrency(totalRevenue)}</span>
          <span>•</span>
          <span>Заказов: {totalOrders}</span>
          <span>•</span>
          <span>Среднее: {formatCurrency(avgRevenue)}/день</span>
        </div>
      </CardHeader>

      <CardContent>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'line' ? (
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="date"
                  stroke="#888888"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  stroke="#888888"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => formatCurrency(value)}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 6, stroke: '#2563eb' }}
                />
              </LineChart>
            ) : (
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis
                  dataKey="date"
                  stroke="#888888"
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  stroke="#888888"
                  tick={{ fontSize: 12 }}
                  tickFormatter={(value) => formatCurrency(value)}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" fill="#2563eb" radius={[2, 2, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
