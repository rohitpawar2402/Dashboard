import { DocumentsList } from '@/components/documents/documents-list'
import { InvoicesClient } from '@/components/documents/invoices-client'
import { TaskSignalement } from '@/components/tasks/task-signalement'
import { documents, invoices } from '@/lib/mock-data'

export default function DocumentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-[1fr,350px]">
        <div className="flex flex-col gap-6">
          <DocumentsList documents={documents} />
          <InvoicesClient invoices={invoices} />
        </div>
        <TaskSignalement />
      </div>
    </div>
  )
}
