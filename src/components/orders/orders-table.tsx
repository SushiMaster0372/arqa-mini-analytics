'use client'

import React, { useState, useMemo } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Eye,
  Filter,
  Download,
} from 'lucide-react'
import { Order, OrderSort } from '@/types'
import { formatCurrency, formatDate, debounce } from '@/lib/utils'
import { ORDER_STATUSES, PAGE_SIZES } from '@/lib/constants'
import { StatusDropdown } from './status-dropdown'
import { OrderDetailsDialog } from './order-details-dialog'
import { usePermissions } from '@/components/auth/role-guard'
import { useCsvExport } from '@/hooks/use-csv-export'
import { Loading } from '@/components/common/loading'

interface OrdersTableProps {
  orders: Order[]
  isLoading?: boolean
  onStatusUpdate?: (orderId: string, status: string) => void
}

interface PaginationState {
  page: number
  pageSize: number
}

export function OrdersTable({
  orders,
  isLoading,
  onStatusUpdate,
}: OrdersTableProps) {
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState<OrderSort>({
    field: 'date',
    direction: 'desc',
  })
  const [pagination, setPagination] = useState<PaginationState>({
    page: 1,
    pageSize: 20,
  })
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const { canEditOrders, isViewer } = usePermissions()
  const { exportOrders } = useCsvExport()

  // Дебаунсированный поиск
  const debouncedSetSearch = useMemo(() => debounce(setSearch, 300), [])

  // Фильтрация и сортировка заказов
  const filteredAndSortedOrders = useMemo(() => {
    let filtered = orders

    // Поиск
    if (search) {
      const searchTerm = search.toLowerCase()
      filtered = filtered.filter(
        (order) =>
          order.id.toLowerCase().includes(searchTerm) ||
          order.customerName.toLowerCase().includes(searchTerm) ||
          order.city.toLowerCase().includes(searchTerm)
      )
    }

    // Фильтр по статусу
    if (statusFilter !== 'all') {
      filtered = filtered.filter((order) => order.status === statusFilter)
    }

    // Сортировка
    filtered.sort((a, b) => {
      const aVal = a[sort.field]
      const bVal = b[sort.field]

      let comparison = 0
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        comparison = aVal.localeCompare(bVal)
      } else if (typeof aVal === 'number' && typeof bVal === 'number') {
        comparison = aVal - bVal
      } else {
        comparison = String(aVal).localeCompare(String(bVal))
      }

      return sort.direction === 'desc' ? -comparison : comparison
    })

    return filtered
  }, [orders, search, statusFilter, sort])

  // Пагинация
  const paginatedOrders = useMemo(() => {
    const startIndex = (pagination.page - 1) * pagination.pageSize
    const endIndex = startIndex + pagination.pageSize
    return filteredAndSortedOrders.slice(startIndex, endIndex)
  }, [filteredAndSortedOrders, pagination])

  const totalPages = Math.ceil(
    filteredAndSortedOrders.length / pagination.pageSize
  )

  // Обработчики
  const handleSort = (field: keyof Order) => {
    if (sort.field === field) {
      setSort((prev) => ({
        ...prev,
        direction: prev.direction === 'asc' ? 'desc' : 'asc',
      }))
    } else {
      setSort({ field: field as any, direction: 'asc' })
    }
    setPagination((prev) => ({ ...prev, page: 1 }))
  }

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, page }))
  }

  const handlePageSizeChange = (pageSize: number) => {
    setPagination({ page: 1, pageSize })
  }

  const handleStatusFilterChange = (status: string) => {
    setStatusFilter(status)
    setPagination((prev) => ({ ...prev, page: 1 }))
  }

  const handleExport = () => {
    exportOrders(filteredAndSortedOrders)
  }

  const getSortIcon = (field: keyof Order) => {
    if (sort.field !== field) {
      return <ArrowUpDown className="h-4 w-4" />
    }
    return sort.direction === 'asc' ? (
      <ArrowUp className="h-4 w-4" />
    ) : (
      <ArrowDown className="h-4 w-4" />
    )
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = ORDER_STATUSES.find((s) => s.value === status)
    if (!statusConfig) return <Badge variant="secondary">{status}</Badge>

    const variants: Record<string, any> = {
      blue: 'default',
      yellow: 'secondary',
      purple: 'secondary',
      green: 'default',
      red: 'destructive',
    }

    return (
      <Badge
        variant={variants[statusConfig.color] || 'secondary'}
        className={
          statusConfig.color === 'green'
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
            : ''
        }
      >
        {statusConfig.label}
      </Badge>
    )
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Заказы</CardTitle>
        </CardHeader>
        <CardContent>
          <Loading text="Загрузка заказов..." className="py-12" />
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Заказы ({filteredAndSortedOrders.length})</CardTitle>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleExport}
                disabled={filteredAndSortedOrders.length === 0}
              >
                <Download className="h-4 w-4 mr-2" />
                Экспорт
              </Button>
            </div>
          </div>

          {/* Фильтры и поиск */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Поиск по ID, клиенту или городу..."
                className="pl-10"
                onChange={(e) => debouncedSetSearch(e.target.value)}
              />
            </div>

            <Select
              value={statusFilter}
              onValueChange={handleStatusFilterChange}
            >
              <SelectTrigger className="w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Все статусы</SelectItem>
                {ORDER_STATUSES.map((status) => (
                  <SelectItem key={status.value} value={status.value}>
                    {status.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead
                    className="cursor-pointer select-none"
                    onClick={() => handleSort('id')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>ID заказа</span>
                      {getSortIcon('id')}
                    </div>
                  </TableHead>
                  <TableHead
                    className="cursor-pointer select-none"
                    onClick={() => handleSort('date')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Дата</span>
                      {getSortIcon('date')}
                    </div>
                  </TableHead>
                  <TableHead
                    className="cursor-pointer select-none"
                    onClick={() => handleSort('customerName')}
                  >
                    <div className="flex items-center space-x-1">
                      <span>Клиент</span>
                      {getSortIcon('customerName')}
                    </div>
                  </TableHead>
                  <TableHead>Город</TableHead>
                  <TableHead>Канал</TableHead>
                  <TableHead>Статус</TableHead>
                  <TableHead
                    className="cursor-pointer select-none text-right"
                    onClick={() => handleSort('total')}
                  >
                    <div className="flex items-center justify-end space-x-1">
                      <span>Сумма</span>
                      {getSortIcon('total')}
                    </div>
                  </TableHead>
                  <TableHead>Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedOrders.map((order) => (
                  <TableRow
                    key={order.id}
                    className="cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{formatDate(order.date)}</TableCell>
                    <TableCell>{order.customerName}</TableCell>
                    <TableCell>{order.city}</TableCell>
                    <TableCell className="capitalize">
                      {order.channel}
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      {canEditOrders ? (
                        <StatusDropdown
                          currentStatus={order.status}
                          onStatusChange={(status) =>
                            onStatusUpdate?.(order.id, status)
                          }
                        />
                      ) : (
                        getStatusBadge(order.status)
                      )}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(order.total)}
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedOrder(order)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {paginatedOrders.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">
                  {filteredAndSortedOrders.length === 0
                    ? 'Заказы не найдены'
                    : 'Нет заказов на данной странице'}
                </p>
              </div>
            )}
          </div>

          {/* Пагинация */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  Показано {paginatedOrders.length} из{' '}
                  {filteredAndSortedOrders.length}
                </span>
                <Select
                  value={pagination.pageSize.toString()}
                  onValueChange={(value) => handlePageSizeChange(Number(value))}
                >
                  <SelectTrigger className="w-[70px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {PAGE_SIZES.map((size) => (
                      <SelectItem key={size} value={size.toString()}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                >
                  Назад
                </Button>

                <div className="flex items-center space-x-1">
                  {Array.from({ length: Math.min(5, totalPages) }).map(
                    (_, i) => {
                      let pageNumber: number
                      if (totalPages <= 5) {
                        pageNumber = i + 1
                      } else {
                        const start = Math.max(1, pagination.page - 2)
                        const end = Math.min(totalPages, start + 4)
                        pageNumber = start + i
                        if (pageNumber > end) return null
                      }

                      return (
                        <Button
                          key={pageNumber}
                          variant={
                            pagination.page === pageNumber
                              ? 'default'
                              : 'outline'
                          }
                          size="sm"
                          onClick={() => handlePageChange(pageNumber)}
                        >
                          {pageNumber}
                        </Button>
                      )
                    }
                  )}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page === totalPages}
                >
                  Далее
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Диалог деталей заказа */}
      <OrderDetailsDialog
        order={selectedOrder}
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </>
  )
}
