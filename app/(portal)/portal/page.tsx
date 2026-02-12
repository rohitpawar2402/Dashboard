'use client'

import { FileText, CheckCircle, Clock, AlertCircle, Upload, Receipt, ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import Link from 'next/link'

const clientStats = {
  pendingTasks: 3,
  completedTasks: 12,
  pendingDocuments: 2,
  pendingInvoices: 1,
}

const recentTasks = [
  { id: '1', name: 'GST Return Filing - Q2', status: 'in_progress', dueDate: '2024-06-15' },
  { id: '2', name: 'Annual Compliance Review', status: 'pending', dueDate: '2024-06-20' },
  { id: '3', name: 'KYC Document Update', status: 'completed', dueDate: '2024-06-01' },
]

const pendingDocuments = [
  { id: '1', name: 'Bank Statement - May 2024', type: 'Required' },
  { id: '2', name: 'Updated Address Proof', type: 'Optional' },
]

const recentInvoices = [
  { id: 'INV-2024-002', amount: 9440, status: 'sent', dueDate: '2024-06-15' },
  { id: 'INV-2024-001', amount: 14160, status: 'paid', paidDate: '2024-05-10' },
]

function getTaskStatusBadge(status: string) {
  switch (status) {
    case 'pending':
      return { label: 'Pending', className: 'bg-amber-100 text-amber-800' }
    case 'in_progress':
      return { label: 'In Progress', className: 'bg-blue-100 text-blue-800' }
    case 'completed':
      return { label: 'Completed', className: 'bg-emerald-100 text-emerald-800' }
    default:
      return { label: status, className: 'bg-gray-100 text-gray-800' }
  }
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export default function ClientPortalPage() {
  const taskProgress = Math.round((clientStats.completedTasks / (clientStats.completedTasks + clientStats.pendingTasks)) * 100)

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Section */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-foreground">Welcome, Femi Fisher</h1>
        <p className="text-muted-foreground">Here is an overview of your account with us.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Tasks</p>
                <p className="text-2xl font-bold">{clientStats.pendingTasks}</p>
              </div>
              <div className="p-2 bg-blue-50 rounded-lg">
                <Clock className="size-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-emerald-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{clientStats.completedTasks}</p>
              </div>
              <div className="p-2 bg-emerald-50 rounded-lg">
                <CheckCircle className="size-5 text-emerald-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Documents Needed</p>
                <p className="text-2xl font-bold">{clientStats.pendingDocuments}</p>
              </div>
              <div className="p-2 bg-amber-50 rounded-lg">
                <Upload className="size-5 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Invoices</p>
                <p className="text-2xl font-bold">{clientStats.pendingInvoices}</p>
              </div>
              <div className="p-2 bg-red-50 rounded-lg">
                <Receipt className="size-5 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Overall Task Progress</h3>
              <span className="text-sm text-muted-foreground">{taskProgress}% Complete</span>
            </div>
            <Progress value={taskProgress} className="h-2" />
            <p className="text-sm text-muted-foreground">
              {clientStats.completedTasks} of {clientStats.completedTasks + clientStats.pendingTasks} tasks completed this quarter
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Tasks */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base font-semibold">Recent Tasks</CardTitle>
            <Link href="/portal/tasks">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowRight className="size-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {recentTasks.map((task) => {
              const statusConfig = getTaskStatusBadge(task.status)
              return (
                <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded">
                      <FileText className="size-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{task.name}</p>
                      <p className="text-xs text-muted-foreground">Due: {task.dueDate}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className={statusConfig.className}>
                    {statusConfig.label}
                  </Badge>
                </div>
              )
            })}
          </CardContent>
        </Card>

        {/* Document Requests */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <AlertCircle className="size-4 text-amber-500" />
              Document Requests
            </CardTitle>
            <Link href="/portal/upload">
              <Button size="sm" className="gap-1 bg-[#1e4d8c] hover:bg-[#163d70] text-white">
                <Upload className="size-3.5" />
                Upload
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {pendingDocuments.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-3 rounded-lg border border-amber-200 bg-amber-50">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-amber-100 rounded">
                    <Upload className="size-4 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{doc.name}</p>
                    <p className="text-xs text-muted-foreground">{doc.type}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">
                  Upload
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Invoices */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-base font-semibold">Recent Invoices</CardTitle>
            <Link href="/portal/invoices">
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ArrowRight className="size-3.5" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {recentInvoices.map((invoice) => (
                <div key={invoice.id} className="flex items-center justify-between p-4 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-muted rounded">
                      <Receipt className="size-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{invoice.id}</p>
                      <p className="text-xs text-muted-foreground">
                        {invoice.status === 'paid' ? `Paid: ${invoice.paidDate}` : `Due: ${invoice.dueDate}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatCurrency(invoice.amount)}</p>
                    <Badge 
                      variant="secondary" 
                      className={invoice.status === 'paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-blue-100 text-blue-800'}
                    >
                      {invoice.status === 'paid' ? 'Paid' : 'Pending'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
