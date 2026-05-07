'use client'

import { MainLayout } from '@/components/layout/MainLayout'

export default function ProjectsPage() {
  return (
    <MainLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Projects</h1>
          <p className="text-muted-foreground mt-1">
            Your code generation history and saved projects
          </p>
        </div>

        <div className="rounded-lg border border-input bg-card p-8 text-center">
          <p className="text-muted-foreground">
            Project history will appear here. All your generation sessions are automatically saved locally.
          </p>
        </div>
      </div>
    </MainLayout>
  )
}
