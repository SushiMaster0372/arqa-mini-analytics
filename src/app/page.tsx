import { MainLayout } from '@/components/layout/main-layout'

export default function HomePage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Дашборд</h1>
          <p className="text-muted-foreground">
            Обзор ключевых метрик и показателей
          </p>
        </div>

        {/* Здесь будут компоненты дашборда */}
        <div className="grid gap-6">
          <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
            <h3 className="text-lg font-medium text-gray-600">
              Компоненты дашборда будут добавлены на следующем этапе
            </h3>
            <p className="text-sm text-gray-500 mt-2">
              Карточки метрик, график выручки, панель фильтров
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
