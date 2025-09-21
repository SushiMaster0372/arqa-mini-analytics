import { MainLayout } from '@/components/layout/main-layout'

export default function CustomersPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Клиенты</h1>
          <p className="text-muted-foreground">
            Справочник клиентов и их история заказов
          </p>
        </div>

        <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
          <h3 className="text-lg font-medium text-gray-600">
            Справочник клиентов будет добавлен на следующем этапе
          </h3>
          <p className="text-sm text-gray-500 mt-2">
            Список клиентов с поиском, фильтрами и детализацией заказов
          </p>
        </div>
      </div>
    </MainLayout>
  )
}
