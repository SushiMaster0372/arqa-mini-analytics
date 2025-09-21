import { MainLayout } from '@/components/layout/main-layout'

export default function OrdersPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Заказы</h1>
          <p className="text-muted-foreground">
            Управление заказами и их статусами
          </p>
        </div>

        <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
          <h3 className="text-lg font-medium text-gray-600">
            Таблица заказов будет добавлена на следующем этапе
          </h3>
          <p className="text-sm text-gray-500 mt-2">
            Таблица с сортировкой, поиском, пагинацией и управлением статусами
          </p>
        </div>
      </div>
    </MainLayout>
  )
}
