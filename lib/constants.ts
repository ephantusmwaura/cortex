export const OLLAMA_URL = process.env.NEXT_PUBLIC_OLLAMA_URL || 'http://localhost:11434'
export const DEEPSEEK_MODEL = process.env.NEXT_PUBLIC_DEEPSEEK_MODEL || 'deepseek-coder'
export const MISTRAL_MODEL = process.env.NEXT_PUBLIC_MISTRAL_MODEL || 'mistral'

export const LANGUAGE_OPTIONS = [
  'javascript',
  'typescript',
  'python',
  'java',
  'csharp',
  'go',
  'rust',
  'cpp',
  'php',
  'swift',
]

export const SYSTEM_PROMPTS = {
  generate: `You are an expert code generator. Generate clean, well-structured, production-ready code.
Follow best practices for the target language.
Include comments for complex logic.
Ensure the code is complete and runnable.`,

  review: `You are an expert code reviewer. Analyze the provided code and give detailed, constructive feedback.
Focus on:
1. Code quality and best practices
2. Potential bugs or issues
3. Performance optimizations
4. Readability and maintainability
5. Security considerations

Provide specific, actionable suggestions.`,
}

export const GENERATION_TIMEOUT = 60000 // 60 seconds
export const REVIEW_TIMEOUT = 30000 // 30 seconds
