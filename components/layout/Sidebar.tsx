'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Icons } from '@/components/icons/Icons'

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Generate Code', icon: 'Sparkles' },
  { href: '/projects', label: 'Projects', icon: 'Folder' },
  { href: '/settings', label: 'Settings', icon: 'Settings' },
] as const

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-border bg-sidebar">
      <div className="p-6">
        <div className="space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
                }`}
              >
                {Icons[item.icon as keyof typeof Icons] && 
                  React.createElement(Icons[item.icon as keyof typeof Icons], { 
                    className: 'w-5 h-5' 
                  })}
                <span>{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Footer info */}
      <div className="absolute bottom-6 left-6 right-6 border-t border-sidebar-border pt-4">
        <p className="text-xs text-sidebar-foreground/60">
          Ollama: <span className="font-mono">localhost:11434</span>
        </p>
      </div>
    </aside>
  )
}
