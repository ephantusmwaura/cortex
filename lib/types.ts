export interface GenerationRequest {
  task: string
  language: string
  context?: string
}

export interface ReviewRequest {
  code: string
  language: string
  context?: string
}

export interface ReviewFeedback {
  issues: ReviewIssue[]
  improvements: string[]
  summary: string
}

export interface ReviewIssue {
  line?: number
  severity: 'high' | 'medium' | 'low'
  message: string
  suggestion?: string
}

export interface EditorState {
  input: string
  generatedCode: string
  feedback: ReviewFeedback | null
  isGenerating: boolean
  isReviewing: boolean
  language: string
  error: string | null
}
