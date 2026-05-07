'use client'

import { Icons } from '@/components/icons/Icons'

interface ActionButtonsProps {
  onGenerate: () => void
  onReview: () => void
  onDownload: () => void
  onCopy: () => void
  isGenerating: boolean
  isReviewing: boolean
  hasCode: boolean
}

export function ActionButtons({
  onGenerate,
  onReview,
  onDownload,
  onCopy,
  isGenerating,
  isReviewing,
  hasCode,
}: ActionButtonsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <button
        onClick={onGenerate}
        disabled={isGenerating}
        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 disabled:opacity-50 transition-opacity"
      >
        <Icons.Sparkles className="w-4 h-4" />
        {isGenerating ? 'Generating...' : 'Generate Code'}
      </button>

      {hasCode && (
        <>
          <button
            onClick={onReview}
            disabled={isReviewing || isGenerating}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-input bg-background text-foreground font-medium text-sm hover:bg-muted disabled:opacity-50 transition-colors"
          >
            <Icons.Eye className="w-4 h-4" />
            {isReviewing ? 'Reviewing...' : 'Review Code'}
          </button>

          <button
            onClick={onCopy}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-input bg-background text-foreground font-medium text-sm hover:bg-muted disabled:opacity-50 transition-colors"
          >
            <Icons.Copy className="w-4 h-4" />
            Copy
          </button>

          <button
            onClick={onDownload}
            disabled={isGenerating}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-input bg-background text-foreground font-medium text-sm hover:bg-muted disabled:opacity-50 transition-colors"
          >
            <Icons.Download className="w-4 h-4" />
            Download
          </button>
        </>
      )}
    </div>
  )
}
