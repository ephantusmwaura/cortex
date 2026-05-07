'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="text-center space-y-6 max-w-2xl">
        {/* Logo */}
        <div className="flex justify-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-bold text-2xl">
            ⌘
          </div>
        </div>

        {/* Title */}
        <h1 className="text-5xl font-bold text-foreground tracking-tight">
          Cortex
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-muted-foreground">
          Seamless AI-Powered Code Generation and Review
        </p>

        {/* Description */}
        <p className="text-base text-muted-foreground max-w-md mx-auto">
          Harness the power of locally-running Ollama models—DeepSeek Coder for generation and Mistral for intelligent code review. No cloud, no limits.
        </p>

        {/* Features */}
        <div className="grid grid-cols-3 gap-6 pt-8">
          <div className="text-center">
            <div className="text-3xl mb-2">✨</div>
            <h3 className="font-medium text-foreground text-sm">Generate</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Create code with DeepSeek Coder
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">👁️</div>
            <h3 className="font-medium text-foreground text-sm">Review</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Get feedback from Mistral
            </p>
          </div>
          <div className="text-center">
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="font-medium text-foreground text-sm">Iterate</h3>
            <p className="text-xs text-muted-foreground mt-1">
              Refine and improve seamlessly
            </p>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-4 justify-center pt-8">
          <Link
            href="/dashboard"
            className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            Get Started
          </Link>
          <Link
            href="/settings"
            className="px-6 py-3 rounded-lg border border-input bg-background text-foreground font-medium hover:bg-muted transition-colors"
          >
            Configure
          </Link>
        </div>

        {/* Footer Info */}
        <div className="pt-12 text-xs text-muted-foreground space-y-1">
          <p>Built with Next.js, React, and Tailwind CSS</p>
          <p>Ollama integration for local AI model support</p>
        </div>
      </div>
    </div>
  )
}
