import { NextRequest, NextResponse } from 'next/server'
import { callOllamaStream, parseReviewFeedback } from '@/lib/ollama'
import { MISTRAL_MODEL, SYSTEM_PROMPTS } from '@/lib/constants'

export async function POST(req: NextRequest) {
  try {
    const { code, language, context } = await req.json()

    if (!code) {
      return NextResponse.json({ error: 'Code is required' }, { status: 400 })
    }

    // Build the review prompt
    let prompt = `Please review the following ${language || 'code'}:\n\n\`\`\`${language}\n${code}\n\`\`\``
    if (context) {
      prompt += `\n\nTask context:\n${context}`
    }
    prompt += '\n\nProvide detailed feedback on code quality, potential issues, and improvements.'

    // Collect full response for parsing
    let fullResponse = ''

    const encoder = new TextEncoder()
    const customReadable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of callOllamaStream(
            MISTRAL_MODEL,
            prompt,
            SYSTEM_PROMPTS.review,
          )) {
            fullResponse += chunk
            controller.enqueue(encoder.encode(chunk))
          }
          controller.close()
        } catch (error) {
          controller.error(error)
        }
      },
    })

    return new NextResponse(customReadable, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    })
  } catch (error) {
    console.error('Review error:', error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'Failed to review code',
      },
      { status: 500 },
    )
  }
}
