# Cortex - AI-Powered Code Generation & Review Interface

A sophisticated Next.js frontend for seamlessly interacting with locally-running Ollama models. Cortex combines the power of DeepSeek Coder for code generation and Mistral for intelligent code review in a minimal, Apple-inspired interface.

## Features

✨ **Code Generation** - Generate clean, production-ready code using DeepSeek Coder
👁️ **Code Review** - Get detailed feedback and improvement suggestions from Mistral
🔄 **Seamless Workflow** - Generate → Review → Refine in one unified interface
💾 **One-Click Download** - Export generated code as files
📋 **Copy to Clipboard** - Quick code sharing and integration
⚙️ **Configurable** - Adjust Ollama URL and model names in Settings
🎨 **Apple-Inspired Design** - Minimal, clean, and intuitive UI

## Requirements

- **Ollama** - Running locally on your machine
- **DeepSeek Coder Model** - For code generation
- **Mistral Model** - For code review
- **Node.js** - 18+ for running the Next.js app
- **Models on X: Drive** - Your Ollama models can be stored on an external X: drive

## Quick Start

### 1. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 2. Set Up Ollama Models

Ensure Ollama is running and your models are configured:

```bash
# Pull DeepSeek Coder (if not already pulled)
ollama pull deepseek-coder

# Pull Mistral (if not already pulled)
ollama pull mistral

# Verify models are loaded
ollama list
```

If your models are stored on your X: drive, configure Ollama's model directory appropriately (see Ollama documentation).

### 3. Run the Development Server

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Configure Cortex

1. Click **Settings** in the sidebar
2. Verify the Ollama Server URL (default: `http://localhost:11434`)
3. Confirm your model names match what Ollama recognizes
4. Click **Save Settings**

### 5. Start Generating and Reviewing Code

1. Go to **Dashboard** or **Generate Code**
2. Describe your code task or paste existing code
3. Click **Generate Code** to use DeepSeek Coder
4. Click **Review Code** to get Mistral's feedback
5. Download or copy your generated code

## Project Structure

```
cortex/
├── app/
│   ├── page.tsx                 # Home/landing page
│   ├── dashboard/page.tsx       # Main code generation interface
│   ├── projects/page.tsx        # Project history (placeholder)
│   ├── settings/page.tsx        # Configuration page
│   ├── api/
│   │   └── ollama/
│   │       ├── generate/route.ts # API for code generation
│   │       └── review/route.ts   # API for code review
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Design tokens & styles
├── components/
│   ├── layout/
│   │   ├── Header.tsx           # Top header navigation
│   │   ├── Sidebar.tsx          # Left sidebar navigation
│   │   └── MainLayout.tsx       # Dashboard layout wrapper
│   ├── editor/
│   │   ├── CodeEditor.tsx       # Input code editor
│   │   ├── GeneratedCode.tsx    # Generated code display
│   │   └── ReviewPanel.tsx      # Review feedback panel
│   └── workflow/
│       └── ActionButtons.tsx    # Generate, Review, Download buttons
├── hooks/
│   ├── useOllamaGenerate.ts     # Code generation hook
│   ├── useOllamaReview.ts       # Code review hook
│   └── useEditorState.ts        # Editor state management
├── lib/
│   ├── types.ts                 # TypeScript interfaces
│   ├── constants.ts             # Configuration constants
│   └── ollama.ts                # Ollama API utilities
├── public/                      # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## Configuration

### Environment Variables

Create a `.env.local` file (optional) to override defaults:

```env
NEXT_PUBLIC_OLLAMA_URL=http://localhost:11434
NEXT_PUBLIC_DEEPSEEK_MODEL=deepseek-coder
NEXT_PUBLIC_MISTRAL_MODEL=mistral
```

Or configure directly in the **Settings** page.

### X: Drive Model Storage

If your models are on an external X: drive:

1. Configure Ollama to use your X: drive as the model directory
2. Ensure the models are properly indexed in Ollama
3. Run `ollama list` to verify they're recognized
4. In Cortex Settings, enter the exact model names as they appear in `ollama list`

## Workflow

### Code Generation

1. **Input**: Describe what code you want to generate or paste pseudocode
2. **Process**: Sends task to DeepSeek Coder via Ollama
3. **Output**: Streaming response displayed in real-time
4. **Actions**: Copy, download, or request review

### Code Review

1. **Input**: Generated code (or any code you want reviewed)
2. **Process**: Sends code to Mistral for analysis
3. **Output**: Structured feedback including issues, improvements, and summary
4. **Actions**: View detailed feedback, refine code, regenerate

### Refinement Loop

1. Modify your original task or input code
2. Click **Generate Code** again
3. Request a new review
4. Iterate until satisfied
5. Download final version

## Design Philosophy

Cortex follows Apple's design principles:
- **Minimal**: Remove unnecessary elements
- **Clean**: Clear hierarchy and spacing
- **Intuitive**: Obvious interactions and feedback
- **Efficient**: Fast workflows with minimal friction

## Technology Stack

- **Frontend**: Next.js 15+ with TypeScript
- **Styling**: Tailwind CSS with Apple-inspired minimal design
- **State Management**: React hooks + localStorage
- **Backend**: Next.js API routes (proxy to Ollama)
- **AI Models**: Ollama (local) - DeepSeek Coder & Mistral

## API Routes

### POST /api/ollama/generate

Generate code based on a task description.

**Request:**
```json
{
  "task": "Create a function that sums two numbers",
  "language": "javascript",
  "context": "Optional additional context"
}
```

**Response:** Streaming text with generated code

### POST /api/ollama/review

Review code and get feedback.

**Request:**
```json
{
  "code": "function add(a, b) { return a + b; }",
  "language": "javascript",
  "context": "Optional task context"
}
```

**Response:** Streaming text with review feedback

## Troubleshooting

### "Could not connect to Ollama"
- Ensure Ollama is running: `ollama serve`
- Check the server URL in Settings (default: `http://localhost:11434`)
- Test connectivity: Visit `http://localhost:11434/api/tags` in your browser

### "Model not found"
- Verify model name in Settings matches output of `ollama list`
- Ensure models are pulled: `ollama pull deepseek-coder`
- Check model path if using X: drive storage

### Code generation is slow
- Larger models or complex tasks may take time
- Ensure Ollama has adequate system resources
- Check if other processes are consuming CPU/GPU

### Review feedback is sparse
- The review depth depends on model capabilities
- Try adjusting the task context for better feedback
- Ensure Mistral model is properly loaded

## Performance Tips

- **Streaming**: Responses stream in real-time for responsive UX
- **localStorage**: Session history automatically persists
- **No backend database**: All processing is local to reduce latency
- **CORS handled**: API routes proxy Ollama to avoid CORS issues

## Building for Production

```bash
npm run build
npm run start
```

The app requires Ollama running on the same network/machine to function.

## Contributing

Feel free to extend Cortex with new features:
- Additional models
- Project persistence (database)
- Syntax highlighting (Monaco Editor)
- Dark/light mode toggle
- Advanced code generation options

## License

MIT

## Support

For issues with Ollama or models, see:
- [Ollama Documentation](https://ollama.ai)
- [DeepSeek Coder](https://github.com/deepseek-ai/deepseek-coder)
- [Mistral Documentation](https://mistral.ai)

For Cortex-specific issues, check the troubleshooting section or create an issue.

---

**Cortex**: The intelligent interface for your local AI models.
