'use client'

import { useState } from 'react'
import { ReviewRequest, ReviewFeedback } from '@/lib/types'
import { parseReviewFeedback } from '@/lib/ollama'

export function useOllamaReview() {
  const [feedback, setFeedback] = useState<ReviewFeedback | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [rawFeedback, setRawFeedback] = useState('')

  const review = async (request: ReviewRequest) => {
    setIsLoading(true)
    setError(null)
    setFeedback(null)
    setRawFeedback('')

    try {
      const response = await fetch('/api/ollama/review', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to review code')
      }

      const reader = response.body?.getReader()
      if (!reader) throw new Error('No response body')

      const decoder = new TextDecoder()
      let accumulated = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        accumulated += chunk
        setRawFeedback(accumulated)
      }

      // Parse the feedback
      const parsed = parseReviewFeedback(accumulated)
      setFeedback(parsed)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unknown error'
      setError(message)
      console.error('Review error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return { review, feedback, rawFeedback, isLoading, error }
}
