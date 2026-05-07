import { NextRequest, NextResponse } from 'next/server'
import { callOllamaStream } from '@/lib/ollama'
import { DEEPSEEK_MODEL, SYSTEM_PROMPTS, GENERATION_TIMEOUT } from '@/lib/constants'

export async function POST(req: NextRequest) {
  try {
    const { task, language, context } = await req.json()

    if (!task) {
      return NextResponse.json({ error: 'Task is required' }, { status: 400 })
    }

    // Build the prompt
    let prompt = `Generate ${language || 'JavaScript'} code for the following task:\n\n${task}`
    if (context) {
      prompt += `\n\nContext:\n${context}`
    }

    // Use a streaming response
    const encoder = new TextEncoder()
    const customReadable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of callOllamaStream(
            DEEPSEEK_MODEL,
            prompt,
            SYSTEM_PROMPTS.generate,
          )) {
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
    console.error('Generation error:', error)
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'Failed to generate code',
      },
      { status: 500 },
    )
  }
}
