'use client'

import { Plus, Import } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatsCards } from './stats-cards'
import { TaskSummary } from './task-summary'
import { ClientSummary } from './client-summary'
import type { DashboardStats, Task, Client } from '@/lib/types'

interface CRMSectionProps {
  stats: DashboardStats
  tasks: Task[]
  clients: Client[]
}

export function CRMSection({ stats, tasks, clients }: CRMSectionProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Header with actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">CRM</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 gap-1 bg-transparent">
            <Plus className="size-3.5" />
            Add
          </Button>
          <Button variant="outline" size="sm" className="h-8 gap-1 bg-transparent">
            <Import className="size-3.5" />
            Import
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards stats={stats} />

      {/* Grid layout for Task Summary and Client Summary */}
      <div className="grid gap-6 lg:grid-cols-2">
        <TaskSummary tasks={tasks} />
        <ClientSummary clients={clients} />
      </div>
    </div>
  )
}
