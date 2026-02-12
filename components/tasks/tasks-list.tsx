'use client'

import { useState } from 'react'
import { Plus, Search, Filter, MoreHorizontal, Eye, Edit, Trash2, Calendar, Clock, User } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Task } from '@/lib/types'

interface TasksListProps {
  tasks: Task[]
}

function getStatusBadge(status: Task['status']) {
  switch (status) {
    case 'pending':
      return { label: 'Pending', className: 'bg-amber-100 text-amber-800 hover:bg-amber-100' }
    case 'in_progress':
      return { label: 'In Progress', className: 'bg-blue-100 text-blue-800 hover:bg-blue-100' }
    case 'blocked':
      return { label: 'Blocked', className: 'bg-red-100 text-red-800 hover:bg-red-100' }
    case 'review':
      return { label: 'Review', className: 'bg-purple-100 text-purple-800 hover:bg-purple-100' }
    case 'completed':
      return { label: 'Completed', className: 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100' }
    default:
      return { label: status, className: 'bg-gray-100 text-gray-800 hover:bg-gray-100' }
  }
}

function getPriorityBadge(priority: Task['priority']) {
  switch (priority) {
    case 'urgent':
      return { label: 'Urgent', className: 'bg-red-100 text-red-800' }
    case 'high':
      return { label: 'High', className: 'bg-orange-100 text-orange-800' }
    case 'medium':
      return { label: 'Medium', className: 'bg-amber-100 text-amber-800' }
    case 'low':
      return { label: 'Low', className: 'bg-gray-100 text-gray-800' }
    default:
      return { label: priority, className: 'bg-gray-100 text-gray-800' }
  }
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

export function TasksList({ tasks }: TasksListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedTasks, setSelectedTasks] = useState<string[]>([])

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.clientName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || task.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const taskCounts = {
    all: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    in_progress: tasks.filter(t => t.status === 'in_progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  }

  const toggleTaskSelection = (taskId: string) => {
    setSelectedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    )
  }

  const toggleAllTasks = () => {
    if (selectedTasks.length === filteredTasks.length) {
      setSelectedTasks([])
    } else {
      setSelectedTasks(filteredTasks.map(t => t.id))
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-xl font-semibold">Tasks</CardTitle>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search tasks..."
                className="pl-9 h-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button className="gap-1 bg-[#1e4d8c] hover:bg-[#163d70] text-white">
              <Plus className="size-4" />
              Add Task
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {/* Status Tabs */}
        <div className="border-b px-6 py-3">
          <Tabs defaultValue="all" onValueChange={setStatusFilter}>
            <TabsList className="h-9 bg-muted/50">
              <TabsTrigger value="all" className="text-xs gap-1">
                All Tasks
                <Badge variant="secondary" className="ml-1 h-5 px-1.5">{taskCounts.all}</Badge>
              </TabsTrigger>
              <TabsTrigger value="pending" className="text-xs gap-1">
                Pending
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 bg-amber-100 text-amber-800">{taskCounts.pending}</Badge>
              </TabsTrigger>
              <TabsTrigger value="in_progress" className="text-xs gap-1">
                In Progress
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 bg-blue-100 text-blue-800">{taskCounts.in_progress}</Badge>
              </TabsTrigger>
              <TabsTrigger value="completed" className="text-xs gap-1">
                Completed
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 bg-emerald-100 text-emerald-800">{taskCounts.completed}</Badge>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Table */}
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10">
                <Checkbox 
                  checked={selectedTasks.length === filteredTasks.length && filteredTasks.length > 0}
                  onCheckedChange={toggleAllTasks}
                />
              </TableHead>
              <TableHead>Task Name</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTasks.map((task) => {
              const statusConfig = getStatusBadge(task.status)
              const priorityConfig = getPriorityBadge(task.priority)
              return (
                <TableRow key={task.id}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedTasks.includes(task.id)}
                      onCheckedChange={() => toggleTaskSelection(task.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">{task.name}</span>
                      <span className="text-xs text-muted-foreground">{task.serviceType}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{task.clientName}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="size-3.5 text-muted-foreground" />
                      {formatDate(task.dueDate)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="size-6">
                        <AvatarFallback className="bg-[#1e4d8c] text-white text-[10px]">
                          {task.assignedToName.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{task.assignedToName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={statusConfig.className}>
                      {statusConfig.label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={priorityConfig.className}>
                      {priorityConfig.label}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 size-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 size-4" />
                          Edit Task
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 size-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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
