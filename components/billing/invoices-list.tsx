'use client'

import { useState } from 'react'
import { Plus, Search, Download, MoreHorizontal, Eye, Edit, Send, Trash2, FileText } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Invoice } from '@/lib/types'

interface InvoicesListProps {
  invoices: Invoice[]
}

function getStatusBadge(status: Invoice['status']) {
  switch (status) {
    case 'draft':
      return { label: 'Draft', className: 'bg-gray-100 text-gray-800 hover:bg-gray-100' }
    case 'sent':
      return { label: 'Sent', className: 'bg-blue-100 text-blue-800 hover:bg-blue-100' }
    case 'paid':
      return { label: 'Paid', className: 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100' }
    case 'overdue':
      return { label: 'Overdue', className: 'bg-red-100 text-red-800 hover:bg-red-100' }
    case 'cancelled':
      return { label: 'Cancelled', className: 'bg-gray-100 text-gray-800 hover:bg-gray-100' }
    default:
      return { label: status, className: 'bg-gray-100 text-gray-800 hover:bg-gray-100' }
  }
}

function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

export function InvoicesList({ invoices }: InvoicesListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([])

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch = invoice.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.clientName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const invoiceCounts = {
    all: invoices.length,
    sent: invoices.filter(i => i.status === 'sent').length,
    paid: invoices.filter(i => i.status === 'paid').length,
    overdue: invoices.filter(i => i.status === 'overdue').length,
  }

  const toggleInvoiceSelection = (invoiceId: string) => {
    setSelectedInvoices(prev => 
      prev.includes(invoiceId) 
        ? prev.filter(id => id !== invoiceId)
        : [...prev, invoiceId]
    )
  }

  const toggleAllInvoices = () => {
    if (selectedInvoices.length === filteredInvoices.length) {
      setSelectedInvoices([])
    } else {
      setSelectedInvoices(filteredInvoices.map(i => i.id))
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CardTitle className="text-xl font-semibold">Billing & Payments</CardTitle>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search invoices..."
                className="pl-9 h-9"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" size="sm" className="h-9 gap-1 bg-transparent">
              <Download className="size-4" />
              Export
            </Button>
            <Button className="gap-1 bg-[#1e4d8c] hover:bg-[#163d70] text-white">
              <Plus className="size-4" />
              New Invoice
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
                All Invoices
                <Badge variant="secondary" className="ml-1 h-5 px-1.5">{invoiceCounts.all}</Badge>
              </TabsTrigger>
              <TabsTrigger value="sent" className="text-xs gap-1">
                Sent
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 bg-blue-100 text-blue-800">{invoiceCounts.sent}</Badge>
              </TabsTrigger>
              <TabsTrigger value="paid" className="text-xs gap-1">
                Paid
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 bg-emerald-100 text-emerald-800">{invoiceCounts.paid}</Badge>
              </TabsTrigger>
              <TabsTrigger value="overdue" className="text-xs gap-1">
                Overdue
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 bg-red-100 text-red-800">{invoiceCounts.overdue}</Badge>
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
                  checked={selectedInvoices.length === filteredInvoices.length && filteredInvoices.length > 0}
                  onCheckedChange={toggleAllInvoices}
                />
              </TableHead>
              <TableHead>Invoice #</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>GST</TableHead>
              <TableHead>Total</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInvoices.map((invoice) => {
              const statusConfig = getStatusBadge(invoice.status)
              return (
                <TableRow key={invoice.id}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedInvoices.includes(invoice.id)}
                      onCheckedChange={() => toggleInvoiceSelection(invoice.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <FileText className="size-4 text-muted-foreground" />
                      <span className="font-medium text-sm">{invoice.invoiceNumber}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{invoice.clientName}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{formatCurrency(invoice.amount)}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">{formatCurrency(invoice.gstAmount)}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm font-medium">{formatCurrency(invoice.totalAmount)}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{formatDate(invoice.dueDate)}</span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={statusConfig.className}>
                      {statusConfig.label}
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
                          View Invoice
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 size-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Send className="mr-2 size-4" />
                          Send Reminder
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 size-4" />
                          Download PDF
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
