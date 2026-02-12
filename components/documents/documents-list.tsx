'use client'

import { useState } from 'react'
import { Plus, Search, Upload, FileText, MoreHorizontal, Eye, Download, Trash2, Building2, Calendar } from 'lucide-react'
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Document } from '@/lib/types'

interface DocumentsListProps {
  documents: Document[]
}

function getStatusBadge(status: Document['status']) {
  switch (status) {
    case 'draft':
      return { label: 'Draft', className: 'bg-gray-100 text-gray-800 hover:bg-gray-100' }
    case 'pending':
      return { label: 'Pending', className: 'bg-amber-100 text-amber-800 hover:bg-amber-100' }
    case 'approved':
      return { label: 'Approved', className: 'bg-emerald-100 text-emerald-800 hover:bg-emerald-100' }
    case 'rejected':
      return { label: 'Rejected', className: 'bg-red-100 text-red-800 hover:bg-red-100' }
    default:
      return { label: status, className: 'bg-gray-100 text-gray-800 hover:bg-gray-100' }
  }
}

function getTypeBadge(type: Document['type']) {
  switch (type) {
    case 'kyc':
      return { label: 'KYC', className: 'bg-blue-100 text-blue-800' }
    case 'working':
      return { label: 'Working', className: 'bg-purple-100 text-purple-800' }
    case 'deliverable':
      return { label: 'Deliverable', className: 'bg-emerald-100 text-emerald-800' }
    case 'invoice':
      return { label: 'Invoice', className: 'bg-amber-100 text-amber-800' }
    case 'contract':
      return { label: 'Contract', className: 'bg-cyan-100 text-cyan-800' }
    default:
      return { label: type, className: 'bg-gray-100 text-gray-800' }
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

export function DocumentsList({ documents }: DocumentsListProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedDocs, setSelectedDocs] = useState<string[]>([])

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.clientName.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const docCounts = {
    all: documents.length,
    pending: documents.filter(d => d.status === 'pending').length,
    approved: documents.filter(d => d.status === 'approved').length,
    rejected: documents.filter(d => d.status === 'rejected').length,
  }

  const toggleDocSelection = (docId: string) => {
    setSelectedDocs(prev => 
      prev.includes(docId) 
        ? prev.filter(id => id !== docId)
        : [...prev, docId]
    )
  }

  const toggleAllDocs = () => {
    if (selectedDocs.length === filteredDocuments.length) {
      setSelectedDocs([])
    } else {
      setSelectedDocs(filteredDocuments.map(d => d.id))
    }
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <CardTitle className="text-xl font-semibold">Documents</CardTitle>
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">Workflow</span> Bigfo comaceds Beportse amall fianance
            </p>
          </div>
          <Button className="gap-1 bg-[#1e4d8c] hover:bg-[#163d70] text-white">
            <Upload className="size-4" />
            Upload Documents
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        {/* Filter Tabs */}
        <div className="border-b px-6 py-3">
          <div className="flex flex-wrap items-center gap-4">
            <Tabs defaultValue="reports" className="flex-1">
              <TabsList className="h-9 bg-muted/50">
                <TabsTrigger value="reports" className="text-xs">All Reports</TabsTrigger>
                <TabsTrigger value="tasks" className="text-xs">All Tasks</TabsTrigger>
                <TabsTrigger value="progress" className="text-xs gap-1">
                  Proglest (015)
                  <Badge variant="secondary" className="ml-1 h-5 px-1.5">{docCounts.pending}</Badge>
                </TabsTrigger>
                <TabsTrigger value="completed" className="text-xs gap-1">
                  coreopieted (20)
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Status Tabs */}
        <div className="border-b px-6 py-3">
          <Tabs defaultValue="all" onValueChange={setStatusFilter}>
            <TabsList className="h-9 bg-muted/50">
              <TabsTrigger value="all" className="text-xs gap-1">
                All Tasks
                <Badge variant="secondary" className="ml-1 h-5 px-1.5">{docCounts.all}</Badge>
              </TabsTrigger>
              <TabsTrigger value="pending" className="text-xs gap-1">
                Pending (55)
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 bg-amber-100 text-amber-800">{docCounts.pending}</Badge>
              </TabsTrigger>
              <TabsTrigger value="in_progress" className="text-xs gap-1">
                In Progress (1A)
              </TabsTrigger>
              <TabsTrigger value="approved" className="text-xs gap-1">
                Completed (233)
                <Badge variant="secondary" className="ml-1 h-5 px-1.5 bg-emerald-100 text-emerald-800">{docCounts.approved}</Badge>
              </TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-2 mt-2">
              <Button variant="outline" size="sm" className="h-8 bg-transparent">Sfrauss</Button>
              <Button variant="ghost" size="icon" className="size-8">
                <Search className="size-3.5" />
              </Button>
            </div>
          </Tabs>
        </div>

        {/* Table */}
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10">
                <Checkbox 
                  checked={selectedDocs.length === filteredDocuments.length && filteredDocuments.length > 0}
                  onCheckedChange={toggleAllDocs}
                />
              </TableHead>
              <TableHead>Task Name</TableHead>
              <TableHead>Clients</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredDocuments.map((doc) => {
              const statusConfig = getStatusBadge(doc.status)
              const typeConfig = getTypeBadge(doc.type)
              return (
                <TableRow key={doc.id}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedDocs.includes(doc.id)}
                      onCheckedChange={() => toggleDocSelection(doc.id)}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="size-8">
                        <AvatarFallback className="bg-amber-100 text-amber-800">
                          <FileText className="size-4" />
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-sm">{doc.clientName}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-muted-foreground">4.0000</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1 text-sm">
                      <Calendar className="size-3.5 text-muted-foreground" />
                      {formatDate(doc.uploadedAt)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="size-6">
                        <AvatarFallback className="bg-[#1e4d8c] text-white text-[10px]">
                          {doc.uploadedBy.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm">{doc.uploadedBy}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={statusConfig.className}>
                      13.08438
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
                          View Document
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 size-4" />
                          Download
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
