'use client'

import { useState, useEffect } from 'react'
import { MainLayout } from '@/components/layout/MainLayout'
import { OLLAMA_URL, DEEPSEEK_MODEL, MISTRAL_MODEL } from '@/lib/constants'

export default function SettingsPage() {
  const [ollamaUrl, setOllamaUrl] = useState(OLLAMA_URL)
  const [deepseekModel, setDeepseekModel] = useState(DEEPSEEK_MODEL)
  const [mistralModel, setMistralModel] = useState(MISTRAL_MODEL)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    // In a real app, these would be saved to env vars or a database
    localStorage.setItem('cortex_ollama_url', ollamaUrl)
    localStorage.setItem('cortex_deepseek_model', deepseekModel)
    localStorage.setItem('cortex_mistral_model', mistralModel)

    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  useEffect(() => {
    // Load from localStorage if available
    const savedUrl = localStorage.getItem('cortex_ollama_url')
    const savedDeepseek = localStorage.getItem('cortex_deepseek_model')
    const savedMistral = localStorage.getItem('cortex_mistral_model')

    if (savedUrl) setOllamaUrl(savedUrl)
    if (savedDeepseek) setDeepseekModel(savedDeepseek)
    if (savedMistral) setMistralModel(savedMistral)
  }, [])

  return (
    <MainLayout>
      <div className="flex flex-col gap-6 max-w-2xl">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">
            Configure Cortex and your Ollama integration
          </p>
        </div>

        {saved && (
          <div className="rounded-lg border border-green-200 bg-green-50 p-4">
            <p className="text-sm text-green-800">Settings saved successfully!</p>
          </div>
        )}

        <div className="rounded-lg border border-input bg-card p-6 space-y-6">
          {/* Ollama Server */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Ollama Server URL
            </label>
            <input
              type="text"
              value={ollamaUrl}
              onChange={(e) => setOllamaUrl(e.target.value)}
              placeholder="http://localhost:11434"
              className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <p className="text-xs text-muted-foreground mt-2">
              The URL where your Ollama instance is running. Ensure models are stored on your X: drive.
            </p>
          </div>

          {/* DeepSeek Model */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              DeepSeek Coder Model Name
            </label>
            <input
              type="text"
              value={deepseekModel}
              onChange={(e) => setDeepseekModel(e.target.value)}
              placeholder="deepseek-coder"
              className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <p className="text-xs text-muted-foreground mt-2">
              The exact name of your DeepSeek Coder model as it appears in Ollama.
            </p>
          </div>

          {/* Mistral Model */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Mistral Model Name
            </label>
            <input
              type="text"
              value={mistralModel}
              onChange={(e) => setMistralModel(e.target.value)}
              placeholder="mistral"
              className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <p className="text-xs text-muted-foreground mt-2">
              The exact name of your Mistral model as it appears in Ollama.
            </p>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity"
          >
            Save Settings
          </button>
        </div>

        {/* Information Section */}
        <div className="rounded-lg border border-input bg-card p-6">
          <h2 className="font-semibold text-foreground mb-3">Getting Started</h2>
          <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
            <li>Ensure Ollama is running on your system</li>
            <li>Verify your DeepSeek Coder and Mistral models are pulled: <code className="bg-background px-2 py-1 rounded text-xs">ollama pull deepseek-coder</code></li>
            <li>Confirm models are stored on your X: drive and configured in Ollama</li>
            <li>Return to Dashboard to start generating and reviewing code</li>
          </ol>
        </div>
      </div>
    </MainLayout>
  )
}
