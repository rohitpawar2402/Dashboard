'use client'

import { Check, MoreHorizontal, Edit } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'

interface TaskSignalement {
  id: string
  name: string
  amount: string
  checked: boolean
}

const taskItems: TaskSignalement[] = [
  { id: '1', name: 'Renhibed GST DI03_Fendlito', amount: '183,000', checked: true },
  { id: '2', name: 'Invalbed MoedlHC80055 Perico', amount: '912,000', checked: true },
  { id: '3', name: 'Invaloces Acienstcs Time Coto', amount: '', checked: false },
  { id: '4', name: 'Promoration $108 Ffnedols', amount: '99,000', checked: false },
  { id: '5', name: 'Bilgital Slginre ment', amount: '183,000', checked: false },
]

const reminderItems = [
  { id: '1', type: 'SMS', name: 'Evnall otrents', action: 'Reicomunent Tineics' },
  { id: '2', type: 'Call', name: 'Ennalt Oires', action: 'Socbommunent Thetics' },
]

export function TaskSignalement() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-base font-semibold">Task Signement</CardTitle>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="size-7">
            <MoreHorizontal className="size-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="size-7">
            <Edit className="size-3.5" />
          </Button>
          <Badge variant="outline" className="ml-2">C23</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {/* Task Items */}
        <div className="flex flex-col gap-2">
          {taskItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-1">
              <div className="flex items-center gap-3">
                <div className={`size-4 rounded ${item.checked ? 'bg-emerald-500' : 'bg-amber-400'}`}>
                  {item.checked && <Check className="size-4 text-white" />}
                </div>
                <span className="text-sm">{item.name}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.amount && <span className="text-sm text-muted-foreground">{item.amount}</span>}
                <Checkbox />
              </div>
            </div>
          ))}
        </div>

        {/* Reminders Section */}
        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-red-600 flex items-center gap-2">
              <span className="size-2 rounded-full bg-red-500"></span>
              Reminders
            </h4>
            <Badge variant="secondary" className="bg-emerald-100 text-emerald-800">Doerneeds</Badge>
          </div>
          <div className="flex flex-col gap-2">
            {reminderItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-1">
                <div className="flex items-center gap-3">
                  <Checkbox />
                  <span className="text-sm font-medium">{item.type}</span>
                  <span className="text-sm text-[#1e4d8c]">{item.name}</span>
                </div>
                <Badge variant="outline" className="text-xs">{item.action}</Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-2">
          <Button className="flex-1 bg-[#1e4d8c] hover:bg-[#163d70] text-white">
            Rootess ID
          </Button>
          <Button variant="secondary" className="flex-1">
            Selual Now
          </Button>
          <Button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white">
            Marle Now
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
