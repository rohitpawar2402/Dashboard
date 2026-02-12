import { FeatureHighlight } from '@/components/dashboard/feature-highlight'
import { CRMSection } from '@/components/dashboard/crm-section'
import { dashboardStats, tasks, clients } from '@/lib/mock-data'

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      {/* Feature Highlight Section */}
      <FeatureHighlight />

      {/* CRM Section */}
      <CRMSection stats={dashboardStats} tasks={tasks} clients={clients} />
    </div>
  )
}
