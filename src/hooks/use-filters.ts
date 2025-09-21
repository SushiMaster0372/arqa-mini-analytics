import { useState, useEffect, useCallback } from 'react'
import { DashboardFilters, OrderFilters, CustomerFilters } from '@/types'
import { getDateRangeByPreset } from '@/lib/utils'
import { STORAGE_KEYS } from '@/lib/constants'

// Хук для фильтров дашборда
export function useDashboardFilters() {
  const [filters, setFilters] = useState<DashboardFilters>(() => {
    // Пробуем загрузить из localStorage
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEYS.FILTERS + '-dashboard')
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          return {
            ...parsed,
            dateRange: {
              from: new Date(parsed.dateRange.from),
              to: new Date(parsed.dateRange.to),
            },
          }
        } catch (error) {
          console.error('Failed to parse saved filters:', error)
        }
      }
    }

    // Дефолтные значения
    return {
      dateRange: getDateRangeByPreset('last30days'),
      preset: 'last30days' as const,
    }
  })

  // Сохраняем фильтры в localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        STORAGE_KEYS.FILTERS + '-dashboard',
        JSON.stringify(filters)
      )
    }
  }, [filters])

  const updateFilters = useCallback((newFilters: Partial<DashboardFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
  }, [])

  const setPreset = useCallback((preset: DashboardFilters['preset']) => {
    if (preset && preset !== 'custom') {
      const dateRange = getDateRangeByPreset(preset)
      setFilters((prev) => ({ ...prev, preset, dateRange }))
    } else {
      setFilters((prev) => ({ ...prev, preset }))
    }
  }, [])

  const setDateRange = useCallback((dateRange: { from: Date; to: Date }) => {
    setFilters((prev) => ({ ...prev, dateRange, preset: 'custom' }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters({
      dateRange: getDateRangeByPreset('last30days'),
      preset: 'last30days',
    })
  }, [])

  return {
    filters,
    updateFilters,
    setPreset,
    setDateRange,
    resetFilters,
  }
}

// Хук для фильтров заказов
export function useOrderFilters() {
  const [filters, setFilters] = useState<OrderFilters>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEYS.FILTERS + '-orders')
      if (saved) {
        try {
          const parsed = JSON.parse(saved)
          return {
            ...parsed,
            dateRange: parsed.dateRange
              ? {
                  from: new Date(parsed.dateRange.from),
                  to: new Date(parsed.dateRange.to),
                }
              : undefined,
          }
        } catch (error) {
          console.error('Failed to parse saved order filters:', error)
        }
      }
    }

    return {}
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        STORAGE_KEYS.FILTERS + '-orders',
        JSON.stringify(filters)
      )
    }
  }, [filters])

  const updateFilters = useCallback((newFilters: Partial<OrderFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters({})
  }, [])

  return {
    filters,
    updateFilters,
    resetFilters,
  }
}

// Хук для фильтров клиентов
export function useCustomerFilters() {
  const [filters, setFilters] = useState<CustomerFilters>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEYS.FILTERS + '-customers')
      if (saved) {
        try {
          return JSON.parse(saved)
        } catch (error) {
          console.error('Failed to parse saved customer filters:', error)
        }
      }
    }

    return {}
  })

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(
        STORAGE_KEYS.FILTERS + '-customers',
        JSON.stringify(filters)
      )
    }
  }, [filters])

  const updateFilters = useCallback((newFilters: Partial<CustomerFilters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters({})
  }, [])

  return {
    filters,
    updateFilters,
    resetFilters,
  }
}
