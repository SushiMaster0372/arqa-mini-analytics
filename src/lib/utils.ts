import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { format, subDays, startOfQuarter, startOfYear } from 'date-fns'
import { ru } from 'date-fns/locale'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Форматирование валюты
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ru-KZ', {
    style: 'currency',
    currency: 'KZT',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount)
}

// Форматирование чисел
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('ru-KZ').format(num)
}

// Форматирование дат
export function formatDate(
  date: string | Date,
  pattern: string = 'dd.MM.yyyy'
): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date
  return format(dateObj, pattern, { locale: ru })
}

// Форматирование даты и времени
export function formatDateTime(date: string | Date): string {
  return formatDate(date, 'dd.MM.yyyy HH:mm')
}

// Получение диапазона дат по пресету
export function getDateRangeByPreset(preset: string) {
  const now = new Date()

  switch (preset) {
    case 'last7days':
      return {
        from: subDays(now, 7),
        to: now,
      }
    case 'last30days':
      return {
        from: subDays(now, 30),
        to: now,
      }
    case 'qtd':
      return {
        from: startOfQuarter(now),
        to: now,
      }
    case 'ytd':
      return {
        from: startOfYear(now),
        to: now,
      }
    default:
      return {
        from: subDays(now, 30),
        to: now,
      }
  }
}

// Вычисление процентного изменения
export function calculatePercentageChange(
  current: number,
  previous: number
): number {
  if (previous === 0) return current > 0 ? 100 : 0
  return ((current - previous) / previous) * 100
}

// Генерация цвета по статусу
export function getStatusColor(status: string): string {
  const colors = {
    new: 'blue',
    processing: 'yellow',
    shipped: 'purple',
    delivered: 'green',
    cancelled: 'red',
  }
  return colors[status as keyof typeof colors] || 'gray'
}

// Генерация случайного ID
export function generateId(prefix: string = 'ID'): string {
  return `${prefix}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`
}

// Дебаунс функция
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

// Сортировка массива объектов
export function sortBy<T>(
  array: T[],
  key: keyof T,
  direction: 'asc' | 'desc' = 'asc'
): T[] {
  return [...array].sort((a, b) => {
    const aVal = a[key]
    const bVal = b[key]

    if (aVal < bVal) return direction === 'asc' ? -1 : 1
    if (aVal > bVal) return direction === 'asc' ? 1 : -1
    return 0
  })
}

// Фильтрация по поисковому запросу
export function filterBySearch<T>(
  array: T[],
  searchTerm: string,
  searchFields: (keyof T)[]
): T[] {
  if (!searchTerm) return array

  const lowercaseSearch = searchTerm.toLowerCase()

  return array.filter((item) =>
    searchFields.some((field) => {
      const value = item[field]
      return value && String(value).toLowerCase().includes(lowercaseSearch)
    })
  )
}

// Экспорт в CSV
export function exportToCSV(
  data: any[],
  filename: string = 'export.csv'
): void {
  if (!data.length) return

  // Получаем заголовки из ключей первого объекта
  const headers = Object.keys(data[0])

  // Создаем CSV контент
  const csvContent = [
    headers.join(','),
    ...data.map((row) =>
      headers
        .map((header) => {
          const value = row[header]
          // Экранируем запятые и кавычки
          return typeof value === 'string' && value.includes(',')
            ? `"${value.replace(/"/g, '""')}"`
            : value
        })
        .join(',')
    ),
  ].join('\n')

  // Создаем и скачиваем файл
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const link = document.createElement('a')

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob)
    link.setAttribute('href', url)
    link.setAttribute('download', filename)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}
