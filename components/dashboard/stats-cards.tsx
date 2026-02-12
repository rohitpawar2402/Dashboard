'use client'

import { Users, FileWarning, AlertTriangle, CreditCard } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { DashboardStats } from '@/lib/types'

interface StatsCardsProps {
  stats: DashboardStats
}

const statConfigs = [
  {
    key: 'activeClients',
    label: 'Active Clients',
    icon: Users,
    bgColor: 'bg-[#1e4d8c]',
    textColor: 'text-white',
    subLabel: 'Small Bins',
  },
  {
    key: 'unpaidInvoices',
    label: 'Unpaid Invoices',
    icon: FileWarning,
    bgColor: 'bg-[#e85d4c]',
    textColor: 'text-white',
    subLabel: 'View all reports',
  },
  {
    key: 'pendingTasks',
    label: 'Pending Tasks',
    icon: AlertTriangle,
    bgColor: 'bg-[#1e4d8c]',
    textColor: 'text-white',
    subLabel: 'Small Bins',
  },
  {
    key: 'overduePayments',
    label: 'Overdue Payments',
    icon: CreditCard,
    bgColor: 'bg-[#3b82a0]',
    textColor: 'text-white',
    subLabel: 'Swal Praice',
  },
] as const

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statConfigs.map((config) => {
        const value = stats[config.key as keyof DashboardStats]
        return (
          <Card
            key={config.key}
            className={cn(
              'relative overflow-hidden p-4',
              config.bgColor,
              config.textColor
            )}
          >
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium opacity-90">{config.label}</span>
                <span className="text-3xl font-bold">{typeof value === 'number' ? value.toLocaleString() : value}</span>
                <span className="text-xs opacity-75">{config.subLabel}</span>
              </div>
              <div className="flex size-10 items-center justify-center rounded-full bg-white/20">
                <config.icon className="size-5" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
