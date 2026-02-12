'use client'

import { DollarSign, TrendingUp, TrendingDown, CreditCard, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface BillingStats {
  totalRevenue: number
  receivables: number
  overdueAmount: number
  collectedThisMonth: number
}

interface BillingOverviewProps {
  stats: BillingStats
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function BillingOverview({ stats }: BillingOverviewProps) {
  const statCards = [
    {
      title: 'Total Revenue',
      value: stats.totalRevenue,
      icon: DollarSign,
      change: '+12.5%',
      changeType: 'positive' as const,
      bgColor: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      borderColor: 'border-l-emerald-500',
    },
    {
      title: 'Receivables',
      value: stats.receivables,
      icon: TrendingUp,
      change: '+8.2%',
      changeType: 'positive' as const,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
      borderColor: 'border-l-blue-500',
    },
    {
      title: 'Overdue Amount',
      value: stats.overdueAmount,
      icon: AlertCircle,
      change: '-3.1%',
      changeType: 'negative' as const,
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
      borderColor: 'border-l-red-500',
    },
    {
      title: 'Collected This Month',
      value: stats.collectedThisMonth,
      icon: CreditCard,
      change: '+15.3%',
      changeType: 'positive' as const,
      bgColor: 'bg-amber-50',
      iconColor: 'text-amber-600',
      borderColor: 'border-l-amber-500',
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat) => (
        <Card key={stat.title} className={cn('border-l-4', stat.borderColor)}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={cn('p-2 rounded-lg', stat.bgColor)}>
              <stat.icon className={cn('size-4', stat.iconColor)} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stat.value)}</div>
            <p className={cn(
              'text-xs mt-1',
              stat.changeType === 'positive' ? 'text-emerald-600' : 'text-red-600'
            )}>
              <span className="inline-flex items-center gap-1">
                {stat.changeType === 'positive' ? (
                  <TrendingUp className="size-3" />
                ) : (
                  <TrendingDown className="size-3" />
                )}
                {stat.change} from last month
              </span>
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
