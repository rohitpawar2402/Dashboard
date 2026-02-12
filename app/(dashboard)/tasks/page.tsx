import { TasksList } from '@/components/tasks/tasks-list'
import { TaskSignalement } from '@/components/tasks/task-signalement'
import { tasks } from '@/lib/mock-data'

export default function TasksPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-[1fr,350px]">
        <TasksList tasks={tasks} />
        <TaskSignalement />
      </div>
    </div>
  )
}
