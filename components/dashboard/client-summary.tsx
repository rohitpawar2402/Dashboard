'use client'

import { Plus, Building2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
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
import Link from 'next/link'
import type { Client } from '@/lib/types'

interface ClientSummaryProps {
  clients: Client[]
}

function getStatusConfig(status: Client['status']) {
  switch (status) {
    case 'active':
      return { label: 'Invoices', className: 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100' }
    case 'inactive':
      return { label: 'Welfare', className: 'bg-amber-100 text-amber-800 hover:bg-amber-100' }
    case 'pending':
      return { label: 'Invoices', className: 'bg-blue-100 text-blue-800 hover:bg-blue-100' }
    default:
      return { label: 'Unknown', className: 'bg-gray-100 text-gray-800 hover:bg-gray-100' }
  }
}

export function ClientSummary({ clients }: ClientSummaryProps) {
  const displayClients = clients.slice(0, 6)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-4">
          <CardTitle className="text-lg font-semibold">Task Summary</CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Thank Doo</span>
            <Select defaultValue="all">
              <SelectTrigger className="h-8 w-[120px]">
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">$033.70184</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Name continuisiabs</span>
          <Select defaultValue="recent">
            <SelectTrigger className="h-8 w-[100px]">
              <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="recent">Eoresat IST</SelectItem>
              <SelectItem value="name">Name</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="mb-4 flex items-center justify-between px-6">
          <span className="text-sm text-muted-foreground">Dfeacece Galee Cost cortineior adis cuthorcts</span>
          <Button size="sm" className="h-8 gap-1">
            <Plus className="size-3.5" />
            Add New Client
          </Button>
        </div>
        <div className="overflow-hidden border-t">
          <div className="bg-muted/50 px-6 py-2 text-sm font-medium text-muted-foreground">
            Drafts clients
          </div>
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Due Date</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Industry</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
                <TableHead className="text-right">%</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {displayClients.map((client) => {
                const statusConfig = getStatusConfig(client.status)
                return (
                  <TableRow key={client.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-8">
                          <AvatarFallback className="bg-[#1e4d8c] text-white text-xs">
                            <Building2 className="size-4" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-medium text-sm">{client.name}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {client.contact}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {client.industry}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={statusConfig.className}>
                        {statusConfig.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Link href={`/clients/${client.id}`} className="text-sm text-[#1e4d8c] hover:underline">
                        View tasks
                      </Link>
                    </TableCell>
                    <TableCell className="text-right text-sm text-muted-foreground">
                      0%
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
