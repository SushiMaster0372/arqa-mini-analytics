'use client'

import React, { useState } from 'react'
import { CalendarIcon, Filter, Download, RefreshCw } from 'lucide-react'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Checkbox } from '@/components/ui/checkbox'
import { DashboardFilters, ChartDataPoint } from '@/types'
import { DATE_PRESETS, ORDER_CHANNELS, CITIES } from '@/lib/constants'
import { formatDate, cn } from '@/lib/utils'
import { useCsvExport } from '@/hooks/use-csv-export'
import { usePermissions } from '@/components/auth/role-guard'

interface FiltersPanelProps {
  filters: DashboardFilters
  onFiltersChange: (filters: Partial<DashboardFilters>) => void
  onPresetChange: (preset: string) => void
  onDateRangeChange: (dateRange: { from: Date; to: Date }) => void
  onResetFilters: () => void
  chartData?: ChartDataPoint[]
  isLoading?: boolean
}

export function FiltersPanel({
  filters,
  onFiltersChange,
  onPresetChange,
  onDateRangeChange,
  onResetFilters,
  chartData = [],
  isLoading,
}: FiltersPanelProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [dateFrom, setDateFrom] = useState<Date | undefined>(
    filters.dateRange.from
  )
  const [dateTo, setDateTo] = useState<Date | undefined>(filters.dateRange.to)
  const { exportDashboardData, canExport } = useCsvExport()
  const { isViewer } = usePermissions()

  // Подсчет активных фильтров
  const activeFiltersCount = [
    filters.channel && filters.channel.length > 0,
    filters.city && filters.city.length > 0,
  ].filter(Boolean).length

  const handlePresetChange = (preset: string) => {
    onPresetChange(preset)
  }

  const handleCustomDateRange = () => {
    if (dateFrom && dateTo) {
      onDateRangeChange({ from: dateFrom, to: dateTo })
      setIsOpen(false)
    }
  }

  const handleChannelChange = (channelValues: string[]) => {
    onFiltersChange({
      channel: channelValues.length > 0 ? (channelValues as any[]) : undefined,
    })
  }

  const handleCityChange = (cityValues: string[]) => {
    onFiltersChange({
      city: cityValues.length > 0 ? cityValues : undefined,
    })
  }

  const handleExport = () => {
    if (chartData.length > 0) {
      const filename = `dashboard_${format(filters.dateRange.from, 'yyyy-MM-dd')}_${format(filters.dateRange.to, 'yyyy-MM-dd')}.csv`
      exportDashboardData(chartData, filename)
    }
  }

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-2">
        {/* Пресеты дат */}
        <Select
          value={filters.preset || 'last30days'}
          onValueChange={handlePresetChange}
        >
          <SelectTrigger className="w-[200px]">
            <CalendarIcon className="mr-2 h-4 w-4" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DATE_PRESETS.map((preset) => (
              <SelectItem key={preset.value} value={preset.value}>
                {preset.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Кастомный диапазон дат */}
        {filters.preset === 'custom' && (
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="min-w-[240px] justify-start text-left font-normal"
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateFrom ? (
                  dateTo ? (
                    <>
                      {format(dateFrom, 'dd.MM.yyyy', { locale: ru })} -{' '}
                      {format(dateTo, 'dd.MM.yyyy', { locale: ru })}
                    </>
                  ) : (
                    format(dateFrom, 'dd.MM.yyyy', { locale: ru })
                  )
                ) : (
                  <span>Выберите период</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <div className="p-4">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">Дата начала</h4>
                    <Calendar
                      mode="single"
                      selected={dateFrom}
                      onSelect={setDateFrom}
                      disabled={(date) =>
                        date > new Date() || date < new Date('1900-01-01')
                      }
                      initialFocus
                    />
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">Дата окончания</h4>
                    <Calendar
                      mode="single"
                      selected={dateTo}
                      onSelect={setDateTo}
                      disabled={(date) =>
                        date > new Date() || date < new Date('1900-01-01')
                      }
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setDateFrom(undefined)
                      setDateTo(undefined)
                    }}
                  >
                    Очистить
                  </Button>
                  <Button size="sm" onClick={handleCustomDateRange}>
                    Применить
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        )}

        {/* Расширенные фильтры */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" className="relative">
              <Filter className="mr-2 h-4 w-4" />
              Фильтры
              {activeFiltersCount > 0 && (
                <Badge className="ml-2 h-5 w-5 p-0 text-xs">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Фильтры дашборда</SheetTitle>
              <SheetDescription>
                Настройте фильтры для детализации данных
              </SheetDescription>
            </SheetHeader>

            <div className="py-6 space-y-6">
              {/* Каналы продаж */}
              <div className="space-y-3">
                <h4 className="font-medium">Каналы продаж</h4>
                <div className="space-y-2">
                  {ORDER_CHANNELS.map((channel) => {
                    const isChecked =
                      filters.channel?.includes(channel.value) || false
                    return (
                      <div
                        key={channel.value}
                        className="flex items-center space-x-2"
                      >
                        <Checkbox
                          id={channel.value}
                          checked={isChecked}
                          onCheckedChange={(checked) => {
                            const currentChannels = filters.channel || []
                            const newChannels = checked
                              ? [...currentChannels, channel.value]
                              : currentChannels.filter(
                                  (c) => c !== channel.value
                                )
                            handleChannelChange(newChannels)
                          }}
                        />
                        <label
                          htmlFor={channel.value}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {channel.label}
                        </label>
                      </div>
                    )
                  })}
                </div>
              </div>

              <Separator />

              {/* Города */}
              <div className="space-y-3">
                <h4 className="font-medium">Города</h4>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {CITIES.map((city) => {
                    const isChecked = filters.city?.includes(city) || false
                    return (
                      <div key={city} className="flex items-center space-x-2">
                        <Checkbox
                          id={city}
                          checked={isChecked}
                          onCheckedChange={(checked) => {
                            const currentCities = filters.city || []
                            const newCities = checked
                              ? [...currentCities, city]
                              : currentCities.filter((c) => c !== city)
                            handleCityChange(newCities)
                          }}
                        />
                        <label
                          htmlFor={city}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {city}
                        </label>
                      </div>
                    )
                  })}
                </div>
              </div>

              <Separator />

              {/* Действия */}
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={onResetFilters}
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Сбросить фильтры
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Действия */}
      <div className="flex items-center space-x-2">
        {/* Показатель периода */}
        <div className="text-sm text-muted-foreground">
          {formatDate(filters.dateRange.from)} -{' '}
          {formatDate(filters.dateRange.to)}
        </div>

        {/* Экспорт */}
        {canExport && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            disabled={isLoading || chartData.length === 0}
          >
            <Download className="mr-2 h-4 w-4" />
            Экспорт
          </Button>
        )}
      </div>
    </div>
  )
}
