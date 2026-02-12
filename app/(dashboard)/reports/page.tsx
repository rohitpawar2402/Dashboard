'use client'

import { BarChart3, PieChart, TrendingUp, Download, Calendar, Filter } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'

const operationsMetrics = [
  { label: 'Tasks Completed', value: 128, change: '+12%', trend: 'up' },
  { label: 'Tasks Pending', value: 45, change: '-5%', trend: 'down' },
  { label: 'Avg. Completion Time', value: '3.2 days', change: '-8%', trend: 'down' },
  { label: 'Team Productivity', value: '94%', change: '+3%', trend: 'up' },
]

const financeMetrics = [
  { label: 'Total Revenue', value: '12,50,000', prefix: 'Rs.', change: '+15%', trend: 'up' },
  { label: 'Receivables', value: '4,50,000', prefix: 'Rs.', change: '+8%', trend: 'up' },
  { label: 'Collection Rate', value: '87%', change: '+5%', trend: 'up' },
  { label: 'Avg. Days to Pay', value: '18 days', change: '-10%', trend: 'down' },
]

const topClients = [
  { name: 'Acme Corporation', revenue: 250000, tasks: 24 },
  { name: 'Woesliant Company', revenue: 180000, tasks: 18 },
  { name: 'Benwack Irene', revenue: 150000, tasks: 15 },
  { name: 'Tate Corporation', revenue: 120000, tasks: 12 },
  { name: 'Stack Taskses', revenue: 95000, tasks: 10 },
]

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
          <p className="text-muted-foreground">View comprehensive reports on operations and finance</p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="this-month">
            <SelectTrigger className="w-[160px]">
              <Calendar className="size-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="this-month">This Month</SelectItem>
              <SelectItem value="last-month">Last Month</SelectItem>
              <SelectItem value="this-quarter">This Quarter</SelectItem>
              <SelectItem value="this-year">This Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-1 bg-transparent">
            <Download className="size-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Report Tabs */}
      <Tabs defaultValue="operations" className="w-full">
        <TabsList className="h-10 bg-muted/50">
          <TabsTrigger value="operations" className="gap-2">
            <BarChart3 className="size-4" />
            Operations Dashboard
          </TabsTrigger>
          <TabsTrigger value="finance" className="gap-2">
            <PieChart className="size-4" />
            Finance Dashboard
          </TabsTrigger>
        </TabsList>

        {/* Operations Tab */}
        <TabsContent value="operations" className="mt-6">
          <div className="flex flex-col gap-6">
            {/* Operations Metrics */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {operationsMetrics.map((metric) => (
                <Card key={metric.label}>
                  <CardContent className="p-4">
                    <div className="flex flex-col gap-2">
                      <p className="text-sm text-muted-foreground">{metric.label}</p>
                      <div className="flex items-end justify-between">
                        <p className="text-2xl font-bold">{metric.value}</p>
                        <Badge 
                          variant="secondary" 
                          className={metric.trend === 'up' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}
                        >
                          <TrendingUp className={`size-3 mr-1 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
                          {metric.change}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Workload Distribution */}
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Task Status Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Completed</span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-32 rounded-full bg-muted overflow-hidden">
                          <div className="h-full bg-emerald-500" style={{ width: '65%' }} />
                        </div>
                        <span className="text-sm font-medium">65%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">In Progress</span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-32 rounded-full bg-muted overflow-hidden">
                          <div className="h-full bg-blue-500" style={{ width: '20%' }} />
                        </div>
                        <span className="text-sm font-medium">20%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Pending</span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-32 rounded-full bg-muted overflow-hidden">
                          <div className="h-full bg-amber-500" style={{ width: '10%' }} />
                        </div>
                        <span className="text-sm font-medium">10%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Overdue</span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-32 rounded-full bg-muted overflow-hidden">
                          <div className="h-full bg-red-500" style={{ width: '5%' }} />
                        </div>
                        <span className="text-sm font-medium">5%</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Delay Tracking</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-sm">On Time Completion</span>
                      <span className="text-sm font-semibold text-emerald-600">85%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-sm">1-3 Days Late</span>
                      <span className="text-sm font-semibold text-amber-600">10%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-sm">4-7 Days Late</span>
                      <span className="text-sm font-semibold text-orange-600">3%</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-red-50">
                      <span className="text-sm">7+ Days Late</span>
                      <span className="text-sm font-semibold text-red-600">2%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Finance Tab */}
        <TabsContent value="finance" className="mt-6">
          <div className="flex flex-col gap-6">
            {/* Finance Metrics */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {financeMetrics.map((metric) => (
                <Card key={metric.label}>
                  <CardContent className="p-4">
                    <div className="flex flex-col gap-2">
                      <p className="text-sm text-muted-foreground">{metric.label}</p>
                      <div className="flex items-end justify-between">
                        <p className="text-2xl font-bold">
                          {metric.prefix}{metric.value}
                        </p>
                        <Badge 
                          variant="secondary" 
                          className={metric.trend === 'up' && metric.label !== 'Receivables' ? 'bg-emerald-100 text-emerald-800' : metric.trend === 'down' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}
                        >
                          <TrendingUp className={`size-3 mr-1 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
                          {metric.change}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Top Clients */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Top Clients by Revenue</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-4">
                  {topClients.map((client, index) => (
                    <div key={client.name} className="flex items-center justify-between p-3 rounded-lg border">
                      <div className="flex items-center gap-4">
                        <span className="flex size-8 items-center justify-center rounded-full bg-[#1e4d8c] text-white text-sm font-medium">
                          {index + 1}
                        </span>
                        <div>
                          <p className="font-medium text-sm">{client.name}</p>
                          <p className="text-xs text-muted-foreground">{client.tasks} tasks completed</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">Rs. {formatCurrency(client.revenue)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
