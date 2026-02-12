'use client'

import { useState } from 'react'
import { Plus, Search, Filter, Building2, MoreHorizontal, Eye, Edit, Trash2 } from 'lucide-react'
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
import Link from 'next/link'
import type { Client } from '@/lib/types'

interface ClientsListProps {
  clients: Client[]
  tenants?: string[]
}

function getStatusBadge(status: Client['status']) {
  switch (status) {
    case 'active':
      return { label: 'Active', className: 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100' }
    case 'inactive':
      return { label: 'Inactive', className: 'bg-gray-100 text-gray-800 hover:bg-gray-100' }
    case 'pending':
      return { label: 'Pending', className: 'bg-amber-100 text-amber-800 hover:bg-amber-100' }
    default:
      return { label: status, className: 'bg-gray-100 text-gray-800 hover:bg-gray-100' }
  }
}

function getRiskBadge(risk: Client['riskCategory']) {
  switch (risk) {
    case 'low':
      return { label: 'Low', className: 'bg-emerald-100 text-emerald-800' }
    case 'medium':
      return { label: 'Medium', className: 'bg-amber-100 text-amber-800' }
    case 'high':
      return { label: 'High', className: 'bg-red-100 text-red-800' }
    default:
      return { label: risk, className: 'bg-gray-100 text-gray-800' }
  }
}

export function ClientsList({ clients, tenants = ['Acme clients', 'Tenant BBS', 'Seepotis'] }: ClientsListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedClients, setSelectedClients] = useState<string[]>([])

  const filteredClients = clients.filter((client) => {
    const matchesSearch = client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.contact.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.code.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || client.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const toggleClientSelection = (clientId: string) => {
    setSelectedClients(prev => 
      prev.includes(clientId) 
        ? prev.filter(id => id !== clientId)
        : [...prev, clientId]
    )
  }

  const toggleAllClients = () => {
    if (selectedClients.length === filteredClients.length) {
      setSelectedClients([])
    } else {
      setSelectedClients(filteredClients.map(c => c.id))
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-semibold">Clients</CardTitle>
            <Button className="gap-1 bg-[#1e4d8c] hover:bg-[#163d70] text-white">
              <Plus className="size-4" />
              Add Documents
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">liRar ime for DAS3 evermners</p>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {/* Tenant Tabs */}
        <div className="border-b px-6 pb-0">
          <Tabs defaultValue="acme" className="w-full">
            <TabsList className="h-auto bg-transparent p-0 gap-0">
              {tenants.map((tenant, index) => (
                <TabsTrigger 
                  key={tenant} 
                  value={index === 0 ? 'acme' : tenant.toLowerCase()}
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-[#1e4d8c] data-[state=active]:bg-[#1e4d8c] data-[state=active]:text-white px-4 py-2"
                >
                  {tenant}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Task Status Tabs */}
        <div className="flex items-center justify-between border-b px-6 py-3">
          <div className="flex items-center gap-4 text-sm">
            <span className="text-muted-foreground">All Tasks</span>
            <span className="text-muted-foreground">Pending (0/5)</span>
            <span className="text-muted-foreground">In Progress (1/4)</span>
            <span className="text-muted-foreground">Completed /0Bs</span>
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex flex-wrap items-center gap-3 border-b px-6 py-3">
          <Select defaultValue="portal">
            <SelectTrigger className="h-8 w-[100px]">
              <SelectValue placeholder="Client" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="portal">Portal II</SelectItem>
              <SelectItem value="all">All</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="mtoctus">
            <SelectTrigger className="h-8 w-[120px]">
              <SelectValue placeholder="MT" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mtoctus">MTOctus</SelectItem>
            </SelectContent>
          </Select>

          <span className="text-sm text-muted-foreground">851 38.2066</span>

          <Button variant="outline" size="sm" className="h-8 bg-transparent">
            Coppurations
          </Button>

          <div className="ml-auto flex items-center gap-2">
            <Tabs defaultValue="all">
              <TabsList className="h-8">
                <TabsTrigger value="all" className="text-xs">All Tasks</TabsTrigger>
                <TabsTrigger value="adapting" className="text-xs">Adaeting (osIs)</TabsTrigger>
                <TabsTrigger value="progress" className="text-xs">In Progress</TabsTrigger>
                <TabsTrigger value="completed" className="text-xs">Completed (ass)</TabsTrigger>
              </TabsList>
            </Tabs>
            
            <Button variant="outline" size="icon" className="size-8 bg-transparent">
              <Edit className="size-3.5" />
            </Button>
            <Button variant="outline" size="icon" className="size-8 bg-transparent">
              <Search className="size-3.5" />
            </Button>
            <Button variant="outline" size="icon" className="size-8 bg-transparent">
              <Plus className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Table */}
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10">
                <Checkbox 
                  checked={selectedClients.length === filteredClients.length && filteredClients.length > 0}
                  onCheckedChange={toggleAllClients}
                />
              </TableHead>
              <TableHead>Task Name</TableHead>
              <TableHead>Clients</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Assigned to</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredClients.map((client) => {
              const statusConfig = getStatusBadge(client.status)
              return (
                <TableRow key={client.id}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedClients.includes(client.id)}
                      onCheckedChange={() => toggleClientSelection(client.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-sm">{client.name}</span>
                      <span className="text-xs text-muted-foreground">{client.industry}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="size-6">
                        <AvatarFallback className="bg-[#1e4d8c] text-white text-[10px]">
                          <Building2 className="size-3" />
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{client.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">1/8</span>
                      <span className="text-sm">73/84</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="size-6">
                        <AvatarFallback className="bg-amber-100 text-amber-800 text-[10px]">
                          {client.assignedManager?.split(' ').map(n => n[0]).join('') || 'NA'}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{client.assignedManager || 'Unassigned'}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8">
                          <MoreHorizontal className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/clients/${client.id}`}>
                            <Eye className="mr-2 size-4" />
                            View Details
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 size-4" />
                          Edit Client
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
