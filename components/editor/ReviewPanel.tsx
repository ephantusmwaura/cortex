'use client'

import { Icons } from '@/components/icons/Icons'
import { ReviewFeedback } from '@/lib/types'

interface ReviewPanelProps {
  feedback: ReviewFeedback | null
  rawFeedback: string
  isLoading: boolean
}

export function ReviewPanel({ feedback, rawFeedback, isLoading }: ReviewPanelProps) {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-foreground">Code Review</label>
        {isLoading && (
          <div className="h-4 w-4 border-2 border-input border-t-primary rounded-full animate-spin" />
        )}
      </div>

      <div className="relative flex-1 rounded-lg border border-input bg-background overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center z-10">
            <div className="flex flex-col items-center gap-2">
              <div className="h-8 w-8 border-4 border-input border-t-primary rounded-full animate-spin" />
              <p className="text-sm text-muted-foreground">Reviewing code...</p>
            </div>
          </div>
        )}

        {feedback || rawFeedback ? (
          <div className="p-4 overflow-auto space-y-4 h-full text-sm">
            {feedback?.issues && feedback.issues.length > 0 && (
              <div>
                <h3 className="font-medium text-foreground mb-2">Issues Found</h3>
                <ul className="space-y-2">
                  {feedback.issues.map((issue, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span
                        className={`min-w-fit px-2 py-1 rounded text-xs font-medium ${
                          issue.severity === 'high'
                            ? 'bg-destructive/10 text-destructive'
                            : issue.severity === 'medium'
                              ? 'bg-yellow-500/10 text-yellow-600'
                              : 'bg-blue-500/10 text-blue-600'
                        }`}
                      >
                        {issue.severity.toUpperCase()}
                      </span>
                      <div className="flex-1">
                        <p className="text-foreground">{issue.message}</p>
                        {issue.suggestion && (
                          <p className="text-muted-foreground text-xs mt-1 flex items-center gap-1">
                            <Icons.AlertCircle className="w-3 h-3" />
                            {issue.suggestion}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {feedback?.improvements && feedback.improvements.length > 0 && (
              <div>
                <h3 className="font-medium text-foreground mb-2">Improvements</h3>
                <ul className="space-y-1">
                  {feedback.improvements.map((improvement, idx) => (
                    <li key={idx} className="flex gap-2 text-foreground">
                      <span>→</span>
                      <span>{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!feedback && rawFeedback && (
              <div className="text-foreground text-xs whitespace-pre-wrap font-mono">
                {rawFeedback}
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p className="text-sm">Review feedback will appear here</p>
          </div>
        )}
      </div>
    </div>
  )
}
