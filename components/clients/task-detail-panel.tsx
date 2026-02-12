'use client'

import { X, Edit, Maximize2, MoreHorizontal, FileText, Building2 } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { Task, Client } from '@/lib/types'

interface TaskDetailPanelProps {
  task?: Task
  client?: Client
  onClose?: () => void
}

const documentsList = [
  { id: 'doc-1', name: 'Acme Silents', description: 'omltacletes - sourirood', icon: Building2 },
  { id: 'doc-2', name: 'Eslopt: Disese tlentlsetlar imqxistennt', description: '', icon: FileText },
  { id: 'doc-3', name: 'Aton Favite', description: 'omctlsclatcs - spurireod', icon: Building2 },
  { id: 'doc-4', name: 'Sorreet Noante', description: 'coinmeeds, spourts', icon: FileText },
]

export function TaskDetailPanel({ task, client, onClose }: TaskDetailPanelProps) {
  // Default values for demo
  const displayTask = task || {
    id: 'task-1',
    name: 'Prepare Monthly GST Return',
    clientName: 'Acme Corporation',
    dueDate: '6/38.2004',
    priority: 'high',
    status: 'in_progress',
  }

  const displayClient = client || {
    id: 'client-1',
    name: 'Acme Corporation',
  }

  return (
    <Card className="h-fit">
      <CardHeader className="flex flex-row items-start justify-between pb-3">
        <div className="flex flex-col gap-1">
          <CardTitle className="text-base font-semibold">{displayTask.name}</CardTitle>
          <p className="text-sm text-muted-foreground">Client: {displayClient.name}</p>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="size-7">
            <Edit className="size-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="size-7">
            <Maximize2 className="size-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="size-7">
            <MoreHorizontal className="size-3.5" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {/* Client Info */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Client Name</span>
          <div className="flex items-center gap-2">
            <Avatar className="size-6">
              <AvatarFallback className="bg-[#1e4d8c] text-white text-[10px]">
                <Building2 className="size-3" />
              </AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">{displayClient.name}</span>
          </div>
        </div>

        {/* Due Date */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Due Date</span>
          <span className="text-sm font-medium">{displayTask.dueDate}</span>
        </div>

        {/* Priority Row */}
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Priority</span>
            <span className="text-sm font-medium">Due Data</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Faslis</span>
            <Badge className="w-fit bg-[#1e4d8c] text-white hover:bg-[#1e4d8c]">nigth</Badge>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs text-muted-foreground">Motires</span>
            <span className="text-sm">HIED</span>
          </div>
        </div>

        {/* Priority Dropdown */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Priority</span>
          <span className="text-sm">Roeplenfractions</span>
        </div>

        {/* Association */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Sossieiation</span>
          <Select defaultValue="precedests">
            <SelectTrigger className="h-8 w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="precedests">Precedests</SelectItem>
            </SelectContent>
          </Select>
          <Button size="sm" className="h-8 bg-[#1e4d8c] hover:bg-[#163d70] text-white">
            Starlass
          </Button>
          <Button variant="outline" size="sm" className="h-8 bg-transparent">
            Serivice Tate
          </Button>
        </div>

        {/* Documents Section */}
        <div className="border-t pt-4">
          <Tabs defaultValue="documents">
            <div className="flex items-center justify-between mb-3">
              <TabsList className="h-8 bg-transparent p-0">
                <TabsTrigger value="documents" className="text-sm font-semibold data-[state=active]:bg-transparent data-[state=active]:shadow-none">
                  Documents
                </TabsTrigger>
                <TabsTrigger value="emags" className="text-sm text-muted-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none">
                  Emags Rivall
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="documents" className="mt-0">
              <div className="flex flex-col gap-2">
                {documentsList.map((doc) => (
                  <div key={doc.id} className="flex items-center gap-3 rounded-md p-2 hover:bg-muted/50">
                    <Avatar className="size-8">
                      <AvatarFallback className="bg-amber-100 text-amber-800">
                        <doc.icon className="size-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{doc.name}</span>
                      {doc.description && (
                        <span className="text-xs text-muted-foreground">{doc.description}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </CardContent>
    </Card>
  )
}
