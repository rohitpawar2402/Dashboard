'use client'

import React from "react"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Building2, LayoutDashboard, FileText, Receipt, Upload, HelpCircle, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

const portalNavItems = [
  { title: 'Dashboard', href: '/portal', icon: LayoutDashboard },
  { title: 'My Tasks', href: '/portal/tasks', icon: FileText },
  { title: 'Documents', href: '/portal/documents', icon: FileText },
  { title: 'Invoices', href: '/portal/invoices', icon: Receipt },
  { title: 'Upload', href: '/portal/upload', icon: Upload },
]

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-lg bg-[#1e4d8c] text-white">
              <Building2 className="size-5" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-foreground">Client Portal</span>
              <span className="text-xs text-muted-foreground">Acme Corporation</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {portalNavItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={pathname === item.href ? 'secondary' : 'ghost'}
                  size="sm"
                  className="gap-2"
                >
                  <item.icon className="size-4" />
                  {item.title}
                </Button>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon">
              <HelpCircle className="size-5" />
            </Button>
            <Avatar className="size-9">
              <AvatarFallback className="bg-[#1e4d8c] text-white text-sm">FF</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container px-4 py-6">
        {children}
      </main>
    </div>
  )
}
