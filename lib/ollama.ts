import { OLLAMA_URL } from './constants'

export async function callOllama(
  model: string,
  prompt: string,
  systemPrompt?: string,
  timeout?: number,
): Promise<string> {
  const controller = new AbortController()
  const timeoutId = timeout ? setTimeout(() => controller.abort(), timeout) : null

  try {
    const response = await fetch(`${OLLAMA_URL}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model,
        prompt,
        system: systemPrompt,
        stream: false,
      }),
      signal: controller.signal,
    })

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.response
  } finally {
    if (timeoutId) clearTimeout(timeoutId)
  }
}

export async function* callOllamaStream(
  model: string,
  prompt: string,
  systemPrompt?: string,
): AsyncGenerator<string> {
  const response = await fetch(`${OLLAMA_URL}/api/generate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      prompt,
      system: systemPrompt,
      stream: true,
    }),
  })

  if (!response.ok) {
    throw new Error(`Ollama API error: ${response.statusText}`)
  }

  const reader = response.body?.getReader()
  if (!reader) throw new Error('No response body')

  const decoder = new TextDecoder()

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      const chunk = decoder.decode(value)
      const lines = chunk.split('\n').filter(Boolean)

      for (const line of lines) {
        try {
          const parsed = JSON.parse(line)
          if (parsed.response) {
            yield parsed.response
          }
        } catch {
          // Skip invalid JSON
        }
      }
    }
  } finally {
    reader.releaseLock()
  }
}

export function parseReviewFeedback(text: string) {
  // Parse structured feedback from Mistral's response
  const issues: Array<{
    severity: 'high' | 'medium' | 'low'
    message: string
    suggestion?: string
  }> = []
  const improvements: string[] = []

  const lines = text.split('\n')

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()

    // Look for severity markers
    if (line.toLowerCase().includes('error') || line.toLowerCase().includes('bug')) {
      issues.push({
        severity: 'high',
        message: line,
      })
    } else if (
      line.toLowerCase().includes('warning') ||
      line.toLowerCase().includes('issue')
    ) {
      issues.push({
        severity: 'medium',
        message: line,
      })
    } else if (
      line.toLowerCase().includes('improvement') ||
      line.toLowerCase().includes('suggestion')
    ) {
      improvements.push(line)
    }
  }

  return {
    issues,
    improvements,
    summary: text.split('\n')[0], // First line as summary
  }
}
