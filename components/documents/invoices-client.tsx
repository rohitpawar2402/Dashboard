'use client'

import { MoreHorizontal, Building2 } from 'lucide-react'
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
import type { Invoice } from '@/lib/types'

interface InvoicesClientProps {
  invoices: Invoice[]
}

const invoiceRows = [
  { id: '1', name: 'Marker Nuertecs', client: 'Client 32', dueDate: '02.692.3004', askport: '32.7', payment: 'Stocers AVolites' },
  { id: '2', name: 'Dia RIsit', client: '$1220,000', dueDate: '02.692.2004', askport: '$1238,000', payment: 'Stocen,Dividtes' },
  { id: '3', name: 'Uba GOIt', client: '$1212,000', dueDate: '02.692.2004', askport: '$1238,000', payment: 'Stocen,Dividtes' },
  { id: '4', name: 'Ule COIs', client: '$1200,000', dueDate: '02.791.2024', askport: '$1213,000', payment: 'Stcoam/Aniilies' },
]

export function InvoicesClient({ invoices }: InvoicesClientProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <CardTitle className="text-base font-semibold">Invoices Client (52)</CardTitle>
          <Select defaultValue="mediasing">
            <SelectTrigger className="h-8 w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="mediasing">Mediasing storist</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2 ml-4">
            <Avatar className="size-8">
              <AvatarFallback className="bg-amber-100 text-amber-800">
                <Building2 className="size-4" />
              </AvatarFallback>
            </Avatar>
            <span className="text-sm text-muted-foreground">DarculaoeOpsolita stutosiom</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Marker Nuertecs</TableHead>
              <TableHead>Client 32</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Askport 32.7</TableHead>
              <TableHead>Payment Daliect</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoiceRows.map((row) => (
              <TableRow key={row.id}>
                <TableCell className="font-medium text-sm">{row.name}</TableCell>
                <TableCell className="text-sm">{row.client}</TableCell>
                <TableCell className="text-sm">{row.dueDate}</TableCell>
                <TableCell className="text-sm text-[#1e4d8c]">{row.askport}</TableCell>
                <TableCell>
                  <Select defaultValue="default">
                    <SelectTrigger className="h-7 w-full border-0 bg-transparent p-0 text-sm">
                      <SelectValue>{row.payment}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="default">{row.payment}</SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
