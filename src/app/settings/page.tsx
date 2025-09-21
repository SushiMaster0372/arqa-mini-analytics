import { MainLayout } from '@/components/layout/main-layout'
import { RoleSwitcher } from '@/components/auth/role-switcher'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

export default function SettingsPage() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Настройки</h1>
          <p className="text-muted-foreground">
            Управление темой, языком и ролями пользователя
          </p>
        </div>

        <div className="grid gap-6">
          {/* Система ролей */}
          <RoleSwitcher />

          {/* Настройки темы и языка - заглушка */}
          <Card>
            <CardHeader>
              <CardTitle>Внешний вид</CardTitle>
              <CardDescription>
                Настройка темы и языка интерфейса
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center p-4 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-sm text-gray-500">
                  Настройки темы и языка будут добавлены на следующем этапе
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}
