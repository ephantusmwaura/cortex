'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/MainLayout'
import { CodeEditor } from '@/components/editor/CodeEditor'
import { GeneratedCode } from '@/components/editor/GeneratedCode'
import { ReviewPanel } from '@/components/editor/ReviewPanel'
import { ActionButtons } from '@/components/workflow/ActionButtons'
import { useOllamaGenerate } from '@/hooks/useOllamaGenerate'
import { useOllamaReview } from '@/hooks/useOllamaReview'
import { useEditorState } from '@/hooks/useEditorState'

export default function DashboardPage() {
  const {
    state,
    updateInput,
    updateGeneratedCode,
    updateFeedback,
    updateLanguage,
    setGenerating,
    setReviewing,
    setError,
    clearAll,
  } = useEditorState()

  const { generate, code: generatedCode, isLoading: isGenerating } = useOllamaGenerate()
  const { review, feedback, rawFeedback, isLoading: isReviewing } = useOllamaReview()

  const handleGenerate = async () => {
    if (!state.input.trim()) {
      setError('Please enter a task or code description')
      return
    }

    setGenerating(true)
    setError(null)

    try {
      await generate({
        task: state.input,
        language: state.language,
      })
    } finally {
      setGenerating(false)
    }
  }

  const handleReview = async () => {
    if (!generatedCode.trim()) {
      setError('No code to review')
      return
    }

    setReviewing(true)
    setError(null)

    try {
      await review({
        code: generatedCode,
        language: state.language,
        context: state.input,
      })
      updateFeedback(feedback)
    } finally {
      setReviewing(false)
    }
  }

  const handleDownload = () => {
    if (!generatedCode) return

    const element = document.createElement('a')
    const file = new Blob([generatedCode], { type: 'text/plain' })
    element.href = URL.createObjectURL(file)

    const ext = state.language === 'javascript' ? 'js' : state.language === 'typescript' ? 'ts' : state.language
    element.download = `cortex_generated_${Date.now()}.${ext}`
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const handleCopy = () => {
    if (!generatedCode) return
    navigator.clipboard.writeText(generatedCode).then(() => {
      setError('Code copied to clipboard!')
      setTimeout(() => setError(null), 2000)
    })
  }

  // Update the local generated code when hook provides new code
  if (generatedCode && generatedCode !== state.generatedCode) {
    updateGeneratedCode(generatedCode)
  }

  return (
    <MainLayout>
      <div className="flex flex-col gap-6 h-full">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Code Generation</h1>
          <p className="text-muted-foreground mt-1">
            Generate and review code using DeepSeek Coder and Mistral
          </p>
        </div>

        {/* Error Alert */}
        {state.error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/5 p-4">
            <p className="text-sm text-destructive">{state.error}</p>
          </div>
        )}

        {/* Action Buttons */}
        <ActionButtons
          onGenerate={handleGenerate}
          onReview={handleReview}
          onDownload={handleDownload}
          onCopy={handleCopy}
          isGenerating={isGenerating}
          isReviewing={isReviewing}
          hasCode={!!state.generatedCode}
        />

        {/* Main Editor Area */}
        <div className="flex gap-6 flex-1 min-h-0">
          {/* Left Panel - Input */}
          <div className="flex-1 flex flex-col">
            <CodeEditor
              value={state.input}
              onChange={updateInput}
              language={state.language}
              onLanguageChange={updateLanguage}
              placeholder="Describe what code you want to generate or paste code for review..."
            />
          </div>

          {/* Right Panel - Output + Review */}
          <div className="flex-1 flex flex-col gap-4">
            <GeneratedCode
              code={state.generatedCode || generatedCode}
              language={state.language}
              isLoading={isGenerating}
            />
            <ReviewPanel
              feedback={feedback}
              rawFeedback={rawFeedback}
              isLoading={isReviewing}
            />
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
