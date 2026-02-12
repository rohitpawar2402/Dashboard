// Core entity types for the CRM system

export type UserRole = 'admin' | 'partner' | 'manager' | 'staff' | 'finance' | 'client'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

export type ClientStatus = 'active' | 'inactive' | 'pending'
export type LeadStatus = 'new' | 'qualified' | 'proposal_sent' | 'approved' | 'rejected'

export interface Client {
  id: string
  code: string
  name: string
  contact: string
  email: string
  phone: string
  industry: string
  status: ClientStatus
  riskCategory: 'low' | 'medium' | 'high'
  kycVerified: boolean
  assignedPartner?: string
  assignedManager?: string
  createdAt: string
}

export type TaskStatus = 'pending' | 'in_progress' | 'blocked' | 'review' | 'completed'
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent'

export interface Task {
  id: string
  name: string
  description?: string
  clientId: string
  clientName: string
  assignedTo: string
  assignedToName: string
  status: TaskStatus
  priority: TaskPriority
  dueDate: string
  estimatedHours?: number
  serviceType: string
  dependencies?: string[]
  createdAt: string
}

export type DocumentStatus = 'draft' | 'pending' | 'approved' | 'rejected'

export interface Document {
  id: string
  name: string
  clientId: string
  clientName: string
  taskId?: string
  type: 'kyc' | 'working' | 'deliverable' | 'invoice' | 'contract'
  status: DocumentStatus
  version: number
  uploadedBy: string
  uploadedAt: string
  signedAt?: string
}

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'

export interface Invoice {
  id: string
  invoiceNumber: string
  clientId: string
  clientName: string
  amount: number
  gstAmount: number
  totalAmount: number
  status: InvoiceStatus
  dueDate: string
  issuedAt: string
  paidAt?: string
  items: InvoiceItem[]
}

export interface InvoiceItem {
  description: string
  quantity: number
  rate: number
  amount: number
}

export interface DashboardStats {
  activeClients: number
  unpaidInvoices: number
  overduePayments: number
  pendingTasks: number
  completedTasks: number
  totalRevenue: number
  receivables: number
}
