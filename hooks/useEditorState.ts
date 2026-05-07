'use client'

import { useState, useEffect } from 'react'
import { EditorState } from '@/lib/types'

const STORAGE_KEY = 'cortex_editor_state'

export function useEditorState() {
  const [state, setState] = useState<EditorState>({
    input: '',
    generatedCode: '',
    feedback: null,
    isGenerating: false,
    isReviewing: false,
    language: 'javascript',
    error: null,
  })

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        const parsed = JSON.parse(saved)
        setState(prev => ({ ...prev, ...parsed }))
      } catch {
        // Ignore parse errors
      }
    }
  }, [])

  // Save to localStorage when state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const updateInput = (input: string) => {
    setState(prev => ({ ...prev, input }))
  }

  const updateGeneratedCode = (code: string) => {
    setState(prev => ({ ...prev, generatedCode: code }))
  }

  const updateFeedback = (feedback: any) => {
    setState(prev => ({ ...prev, feedback }))
  }

  const updateLanguage = (language: string) => {
    setState(prev => ({ ...prev, language }))
  }

  const setGenerating = (isGenerating: boolean) => {
    setState(prev => ({ ...prev, isGenerating }))
  }

  const setReviewing = (isReviewing: boolean) => {
    setState(prev => ({ ...prev, isReviewing }))
  }

  const setError = (error: string | null) => {
    setState(prev => ({ ...prev, error }))
  }

  const clearAll = () => {
    setState({
      input: '',
      generatedCode: '',
      feedback: null,
      isGenerating: false,
      isReviewing: false,
      language: 'javascript',
      error: null,
    })
  }

  return {
    state,
    updateInput,
    updateGeneratedCode,
    updateFeedback,
    updateLanguage,
    setGenerating,
    setReviewing,
    setError,
    clearAll,
  }
}
