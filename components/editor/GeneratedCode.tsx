'use client'

interface GeneratedCodeProps {
  code: string
  language: string
  isLoading: boolean
}

export function GeneratedCode({ code, language, isLoading }: GeneratedCodeProps) {
  const lineCount = code.split('\n').length

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-foreground">Generated Code</label>
          {code && (
            <span className="text-xs text-muted-foreground">
              ({lineCount} {lineCount === 1 ? 'line' : 'lines'})
            </span>
          )}
        </div>
      </div>

      <div className="relative flex-1 rounded-lg border border-input bg-background overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 bg-background/50 backdrop-blur-sm flex items-center justify-center z-10">
            <div className="flex flex-col items-center gap-2">
              <div className="h-8 w-8 border-4 border-input border-t-primary rounded-full animate-spin" />
              <p className="text-sm text-muted-foreground">Generating code...</p>
            </div>
          </div>
        )}

        {code ? (
          <pre className="p-4 overflow-auto font-mono text-sm text-foreground h-full">
            <code>{code}</code>
          </pre>
        ) : (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            <p className="text-sm">Generated code will appear here</p>
          </div>
        )}
      </div>
    </div>
  )
}
