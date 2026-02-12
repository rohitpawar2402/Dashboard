'use client'

import { Bell, Send, Clock, AlertTriangle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

interface Reminder {
  id: string
  clientName: string
  invoiceNumber: string
  amount: number
  dueDate: string
  daysOverdue: number
  remindersSent: number
}

const reminders: Reminder[] = [
  {
    id: '1',
    clientName: 'Woesliant Company',
    invoiceNumber: 'INV-2024-003',
    amount: 17700,
    dueDate: '2024-05-20',
    daysOverdue: 25,
    remindersSent: 2,
  },
  {
    id: '2',
    clientName: 'Tate Corporation',
    invoiceNumber: 'INV-2024-005',
    amount: 14396,
    dueDate: '2024-05-25',
    daysOverdue: 20,
    remindersSent: 1,
  },
]

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function PaymentReminders() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <Bell className="size-5 text-amber-500" />
          <CardTitle className="text-base font-semibold">Payment Reminders</CardTitle>
        </div>
        <Badge variant="secondary" className="bg-red-100 text-red-800">
          {reminders.length} Overdue
        </Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {reminders.map((reminder) => (
          <div
            key={reminder.id}
            className="flex flex-col gap-3 rounded-lg border p-4"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="size-10">
                  <AvatarFallback className="bg-[#1e4d8c] text-white text-sm">
                    {reminder.clientName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="font-medium text-sm">{reminder.clientName}</span>
                  <span className="text-xs text-muted-foreground">{reminder.invoiceNumber}</span>
                </div>
              </div>
              <Badge variant="destructive" className="gap-1">
                <AlertTriangle className="size-3" />
                {reminder.daysOverdue}d overdue
              </Badge>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Amount Due</span>
              <span className="font-semibold text-red-600">{formatCurrency(reminder.amount)}</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground flex items-center gap-1">
                <Clock className="size-3.5" />
                Reminders Sent
              </span>
              <span>{reminder.remindersSent} of 3</span>
            </div>

            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                View Invoice
              </Button>
              <Button size="sm" className="flex-1 gap-1 bg-[#1e4d8c] hover:bg-[#163d70] text-white">
                <Send className="size-3.5" />
                Send Reminder
              </Button>
            </div>
          </div>
        ))}

        {/* Escalation Section */}
        <div className="border-t pt-4">
          <h4 className="text-sm font-medium mb-3">Recovery Workflow</h4>
          <div className="flex flex-col gap-2 text-sm">
            <div className="flex items-center justify-between p-2 rounded bg-muted/50">
              <span>1st Reminder</span>
              <Badge variant="outline">3 days after due</Badge>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-muted/50">
              <span>2nd Reminder</span>
              <Badge variant="outline">7 days after due</Badge>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-muted/50">
              <span>Final Notice</span>
              <Badge variant="outline">14 days after due</Badge>
            </div>
            <div className="flex items-center justify-between p-2 rounded bg-red-50">
              <span className="text-red-700">Partner Escalation</span>
              <Badge variant="destructive">21+ days</Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
