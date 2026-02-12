'use client'

import { MoreHorizontal, Download, Plus, ArrowUpDown } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'
import type { Task } from '@/lib/types'

interface TaskSummaryProps {
  tasks: Task[]
}

function getStatusBadge(dueDate: string) {
  const today = new Date()
  const due = new Date(dueDate)
  const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
  
  if (diffDays < 0) {
    return { label: 'Overdue', variant: 'destructive' as const, icon: '!' }
  }
  if (diffDays === 0) {
    return { label: 'Due Today', variant: 'default' as const, icon: null }
  }
  if (diffDays <= 7) {
    return { label: 'Due This Week', variant: 'secondary' as const, icon: null }
  }
  return { label: 'Upcoming', variant: 'outline' as const, icon: null }
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

export function TaskSummary({ tasks }: TaskSummaryProps) {
  const displayTasks = tasks.slice(0, 5)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold">Task Summary</CardTitle>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="h-8 gap-1 bg-transparent">
            <Download className="size-3.5" />
            <span className="hidden sm:inline">Due DISS</span>
          </Button>
          <Button variant="outline" size="sm" className="h-8 gap-1 bg-transparent">
            <span>Import CSV</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10">
                <Checkbox />
              </TableHead>
              <TableHead>
                <div className="flex items-center gap-1">
                  Task Name
                  <ArrowUpDown className="size-3 text-muted-foreground" />
                </div>
              </TableHead>
              <TableHead>Due Today</TableHead>
              <TableHead>Due This Week</TableHead>
              <TableHead>Overdue</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {displayTasks.map((task) => {
              const status = getStatusBadge(task.dueDate)
              return (
                <TableRow key={task.id}>
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell className="font-medium">
                    <div className="flex flex-col">
                      <span className="text-sm">{task.name}</span>
                      <span className="text-xs text-muted-foreground">{task.assignedToName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">
                      {task.clientName}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">
                      {formatDate(task.dueDate)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {status.label === 'Overdue' && (
                        <Badge variant="destructive" className="gap-1">
                          <span className="text-xs">!</span>
                          {Math.abs(Math.ceil((new Date(task.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)))}d
                        </Badge>
                      )}
                      <span className="text-xs text-muted-foreground">+M</span>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
