import { useCallback } from 'react'
import { exportToCSV, formatDate, formatCurrency } from '@/lib/utils'
import { useToast } from '@/hooks/use-toast'
import { Order, Customer, ChartDataPoint } from '@/types'
import { usePermissions } from '@/components/auth/role-guard'

// Хук для экспорта данных в CSV
export function useCsvExport() {
  const { toast } = useToast()
  const { canExportData } = usePermissions()

  const exportOrders = useCallback(
    (orders: Order[]) => {
      if (!canExportData) {
        toast({
          title: 'Нет доступа',
          description: 'У вас нет прав для экспорта данных',
          variant: 'destructive',
        })
        return
      }

      try {
        const exportData = orders.map((order) => ({
          'ID заказа': order.id,
          Дата: formatDate(order.date),
          Клиент: order.customerName,
          Город: order.city,
          Канал: order.channel,
          Статус: order.status,
          Сумма: order.total,
          'Сумма (форматированная)': formatCurrency(order.total),
          'Количество позиций': order.items.length,
          Комментарий: order.comment || '',
        }))

        const filename = `orders_${formatDate(new Date(), 'yyyy-MM-dd')}.csv`
        exportToCSV(exportData, filename)

        toast({
          title: 'Экспорт завершен',
          description: `Экспортировано ${orders.length} заказов`,
        })
      } catch (error) {
        toast({
          title: 'Ошибка экспорта',
          description: 'Не удалось экспортировать данные',
          variant: 'destructive',
        })
      }
    },
    [canExportData, toast]
  )

  const exportCustomers = useCallback(
    (customers: Customer[]) => {
      if (!canExportData) {
        toast({
          title: 'Нет доступа',
          description: 'У вас нет прав для экспорта данных',
          variant: 'destructive',
        })
        return
      }

      try {
        const exportData = customers.map((customer) => ({
          'ID клиента': customer.id,
          Имя: customer.name,
          Email: customer.email,
          Город: customer.city,
          LTV: customer.ltv,
          'LTV (форматированная)': formatCurrency(customer.ltv),
          'Количество заказов': customer.ordersCount,
          'Первый заказ': formatDate(customer.firstOrderDate),
          'Последний заказ': formatDate(customer.lastOrderDate),
          Телефон: customer.phone || '',
        }))

        const filename = `customers_${formatDate(new Date(), 'yyyy-MM-dd')}.csv`
        exportToCSV(exportData, filename)

        toast({
          title: 'Экспорт завершен',
          description: `Экспортировано ${customers.length} клиентов`,
        })
      } catch (error) {
        toast({
          title: 'Ошибка экспорта',
          description: 'Не удалось экспортировать данные',
          variant: 'destructive',
        })
      }
    },
    [canExportData, toast]
  )

  const exportDashboardData = useCallback(
    (data: ChartDataPoint[], filename?: string) => {
      if (!canExportData) {
        toast({
          title: 'Нет доступа',
          description: 'У вас нет прав для экспорта данных',
          variant: 'destructive',
        })
        return
      }

      try {
        const exportData = data.map((item) => ({
          Дата: formatDate(item.date),
          Выручка: item.revenue,
          'Выручка (форматированная)': formatCurrency(item.revenue),
          Заказы: item.orders,
          AOV: item.revenue / item.orders || 0,
          'AOV (форматированная)': formatCurrency(
            item.revenue / item.orders || 0
          ),
        }))

        const csvFilename =
          filename || `dashboard_${formatDate(new Date(), 'yyyy-MM-dd')}.csv`
        exportToCSV(exportData, csvFilename)

        toast({
          title: 'Экспорт завершен',
          description: `Экспортировано ${data.length} записей`,
        })
      } catch (error) {
        toast({
          title: 'Ошибка экспорта',
          description: 'Не удалось экспортировать данные',
          variant: 'destructive',
        })
      }
    },
    [canExportData, toast]
  )

  return {
    exportOrders,
    exportCustomers,
    exportDashboardData,
    canExport: canExportData,
  }
}
