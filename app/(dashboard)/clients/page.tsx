import { ClientsList } from '@/components/clients/clients-list'
import { TaskDetailPanel } from '@/components/clients/task-detail-panel'
import { clients } from '@/lib/mock-data'

export default function ClientsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-[1fr,380px]">
        <ClientsList clients={clients} />
        <TaskDetailPanel />
      </div>
    </div>
  )
}
