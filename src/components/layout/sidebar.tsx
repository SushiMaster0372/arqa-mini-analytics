'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { RoleIndicator } from '@/components/auth/role-indicator'
import {
  BarChart3,
  ShoppingCart,
  Users,
  Settings,
  ChevronLeft,
  ChevronRight,
  Home,
} from 'lucide-react'
import { ROUTES } from '@/lib/constants'

interface SidebarProps {
  isOpen: boolean
  onToggle: () => void
}

const navigationItems = [
  {
    title: 'Дашборд',
    href: ROUTES.DASHBOARD,
    icon: BarChart3,
  },
  {
    title: 'Заказы',
    href: ROUTES.ORDERS,
    icon: ShoppingCart,
  },
  {
    title: 'Клиенты',
    href: ROUTES.CUSTOMERS,
    icon: Users,
  },
  {
    title: 'Настройки',
    href: ROUTES.SETTINGS,
    icon: Settings,
  },
]

export function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200 dark:border-gray-700">
        {isOpen && (
          <div className="flex items-center space-x-2">
            <Home className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">ARQA Analytics</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="h-8 w-8 p-0"
        >
          {isOpen ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2 p-4">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link key={item.href} href={item.href}>
              <Button
                variant={isActive ? 'default' : 'ghost'}
                className={cn(
                  'w-full justify-start h-10',
                  !isOpen && 'px-2',
                  isActive && 'bg-primary text-primary-foreground'
                )}
              >
                <Icon className={cn('h-4 w-4', isOpen && 'mr-2')} />
                {isOpen && item.title}
              </Button>
            </Link>
          )
        })}
      </nav>

      {/* Footer with Role Indicator */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        {isOpen ? (
          <RoleIndicator variant="default" />
        ) : (
          <div className="flex justify-center">
            <RoleIndicator variant="compact" />
          </div>
        )}
      </div>
    </div>
  )
}
