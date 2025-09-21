import { OrderStatus, OrderChannel } from '@/types'

// Статусы заказов
export const ORDER_STATUSES: {
  value: OrderStatus
  label: string
  color: string
}[] = [
  { value: 'new', label: 'Новый', color: 'blue' },
  { value: 'processing', label: 'Обработка', color: 'yellow' },
  { value: 'shipped', label: 'Отправлен', color: 'purple' },
  { value: 'delivered', label: 'Доставлен', color: 'green' },
  { value: 'cancelled', label: 'Отменен', color: 'red' },
]

// Каналы продаж
export const ORDER_CHANNELS: { value: OrderChannel; label: string }[] = [
  { value: 'web', label: 'Веб-сайт' },
  { value: 'mobile', label: 'Мобильное приложение' },
  { value: 'offline', label: 'Офлайн магазин' },
]

// Города
export const CITIES = [
  'Алматы',
  'Астана',
  'Шымкент',
  'Актобе',
  'Тараз',
  'Павлодар',
  'Усть-Каменогорск',
  'Семей',
  'Атырау',
  'Костанай',
]

// Пресеты дат для фильтров
export const DATE_PRESETS = [
  { value: 'last7days', label: 'Последние 7 дней' },
  { value: 'last30days', label: 'Последние 30 дней' },
  { value: 'qtd', label: 'Текущий квартал' },
  { value: 'ytd', label: 'Текущий год' },
  { value: 'custom', label: 'Произвольный период' },
] as const

// Размеры страниц для пагинации
export const PAGE_SIZES = [10, 20, 50, 100]

// Форматы чисел
export const CURRENCY_FORMAT = new Intl.NumberFormat('ru-KZ', {
  style: 'currency',
  currency: 'KZT',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

export const NUMBER_FORMAT = new Intl.NumberFormat('ru-KZ')

// Форматы дат
export const DATE_FORMAT = new Intl.DateTimeFormat('ru-KZ', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export const DATETIME_FORMAT = new Intl.DateTimeFormat('ru-KZ', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
})

// Ключи для localStorage
export const STORAGE_KEYS = {
  THEME: 'arqa-theme',
  LANGUAGE: 'arqa-language',
  FILTERS: 'arqa-filters',
  PAGINATION: 'arqa-pagination',
} as const

// Роуты приложения
export const ROUTES = {
  DASHBOARD: '/',
  ORDERS: '/orders',
  CUSTOMERS: '/customers',
  SETTINGS: '/settings',
} as const
