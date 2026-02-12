import { BillingOverview } from '@/components/billing/billing-overview'
import { InvoicesList } from '@/components/billing/invoices-list'
import { PaymentReminders } from '@/components/billing/payment-reminders'
import { invoices } from '@/lib/mock-data'

const billingStats = {
  totalRevenue: 1250000,
  receivables: 450000,
  overdueAmount: 32096,
  collectedThisMonth: 180000,
}

export default function BillingPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Overview Stats */}
      <BillingOverview stats={billingStats} />

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-[1fr,380px]">
        <InvoicesList invoices={invoices} />
        <PaymentReminders />
      </div>
    </div>
  )
}
