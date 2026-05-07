# 🚀 CORTEX - START HERE

Welcome to **Cortex**, your AI-powered code generation and review interface for locally-running Ollama models!

## What is Cortex?

Cortex is a beautiful, minimal Next.js web interface that lets you:
- ✨ **Generate code** using DeepSeek Coder
- 👁️ **Review code** with Mistral
- 🔄 **Iterate seamlessly** in a single unified workflow
- 📋 **Download & share** generated code instantly
- ⚙️ **Configure everything** locally - no cloud, no limits

## Quick Start (5 Minutes)

### Prerequisites
You need:
- ✅ Ollama installed and running (`ollama serve`)
- ✅ DeepSeek Coder model (`ollama pull deepseek-coder`)
- ✅ Mistral model (`ollama pull mistral`)
- ✅ Node.js 18+ installed

### Installation

```bash
# 1. Navigate to the project
cd cortex

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

**Open your browser:** http://localhost:3000

That's it! You should see the Cortex landing page with the ⌘ logo.

### First Code Generation

1. Click **"Get Started"** button
2. In the left panel, type:
   ```
   Create a JavaScript function that validates email addresses
   ```
3. Click **"✨ Generate Code"**
4. Watch code appear on the right (streaming in real-time!)
5. Click **"👁️ Review Code"** to get Mistral's feedback
6. Click **"⬇️ Download"** to save the generated code

Congratulations! You just generated and reviewed code with AI! 🎉

## Important Files to Read

Read these **in this order** for complete understanding:

1. **This file (START_HERE.md)** ← You are here
2. **QUICKSTART.md** - 5-minute quick start guide
3. **README.md** - Complete documentation and features
4. **SETUP_GUIDE.md** - Detailed setup for all scenarios
5. **DELIVERY.md** - Technical overview and architecture

## Project Structure Overview

```
cortex/
├── app/                    # Next.js app routes
│   ├── page.tsx           # Beautiful landing page
│   ├── dashboard/         # Main code generation interface
│   ├── projects/          # Project history
│   ├── settings/          # Configuration page
│   └── api/ollama/        # API routes to Ollama
├── components/            # Reusable React components
│   ├── layout/            # Header, Sidebar, MainLayout
│   ├── editor/            # Code editor & display
│   └── workflow/          # Generate/Review/Download buttons
├── hooks/                 # Custom React hooks
├── lib/                   # Utilities & constants
└── [Documentation files]  # README, SETUP_GUIDE, etc.
```

## Key Features

### Code Generation
- Describe what you want in natural language
- DeepSeek Coder generates clean, production-ready code
- Supports JavaScript, TypeScript, Python, Java, Go, Rust, etc.
- Real-time streaming for responsive feedback

### Code Review
- Generated code automatically shows review capability
- Mistral analyzes for:
  - Bugs and potential issues
  - Best practices violations
  - Performance optimizations
  - Readability improvements
  - Security concerns
- Structured feedback with severity levels

### Seamless Workflow
```
Task Description
      ↓
  Generate Code
      ↓
  Review Feedback
      ↓
  Download/Copy
      ↓
  Refine & Iterate
```

### Beautiful Design
- Minimal, Apple-inspired aesthetic
- Clean typography and spacing
- Responsive layout
- Light and dark mode ready
- Subtle animations

## Settings & Configuration

### Access Settings
- Click **Settings** in the left sidebar
- Or navigate to: http://localhost:3000/settings

### What You Can Configure

1. **Ollama Server URL**
   - Default: `http://localhost:11434`
   - Change if Ollama runs elsewhere

2. **DeepSeek Model Name**
   - Default: `deepseek-coder`
   - Must match output of `ollama list`

3. **Mistral Model Name**
   - Default: `mistral`
   - Must match output of `ollama list`

### X: Drive Model Storage

If your models are on an external X: drive:

1. Configure Ollama to use X: drive:
   ```bash
   # Windows: Set environment variable
   set OLLAMA_MODELS=X:\Ollama\models
   
   # macOS/Linux: 
   export OLLAMA_MODELS=/Volumes/X:/Ollama/models
   ```

2. Run `ollama serve` to start Ollama

3. Verify models: `ollama list`

4. In Cortex Settings, confirm model names match exactly

## Troubleshooting

### "Could not connect to Ollama"
**Solution:** Ensure Ollama is running
```bash
ollama serve
```
Then refresh browser.

### "Model not found"
**Solution:** Check exact model names
```bash
ollama list
```
Copy the exact name (e.g., `deepseek-coder:latest`) into Settings.

### Port 3000 already in use
**Solution:** Use a different port
```bash
npm run dev -- -p 3001
```

### npm command not found
**Solution:** Install Node.js from https://nodejs.org/

## Development

### Useful Commands

```bash
# Development (with hot reload)
npm run dev

# Production build
npm run build

# Start production server
npm run start

# Check for TypeScript errors
npm run build  # Shows any issues

# View project file structure
ls -la
```

### Project Tech Stack

- **Frontend**: Next.js 16+ with TypeScript
- **Styling**: Tailwind CSS 4+
- **Components**: shadcn/ui
- **State**: React hooks + localStorage
- **APIs**: Next.js API routes
- **AI Models**: Ollama (local)

## Workflow Examples

### Example 1: Generate Simple Function

**Input:**
```
Create a Python function to calculate factorial of a number
```

**Output:**
```python
def factorial(n):
    if n < 0:
        raise ValueError("Factorial is not defined for negative numbers")
    if n == 0 or n == 1:
        return 1
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result
```

**Review:**
- Missing docstring (low severity)
- Consider using math.factorial for production (suggestion)
- Good error handling (positive feedback)

---

### Example 2: Review Existing Code

Paste your own code in the left panel and click "Review Code" to get detailed feedback.

---

## Browser Requirements

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Desktop optimized (mobile support coming).

## Performance Tips

1. **First Generation**: Takes longer (model warming up) - be patient!
2. **X: Drive Performance**: Use USB 3.0+ for faster model loading
3. **Large Models**: May need 16GB+ RAM for optimal performance
4. **Streaming**: Watch the progress as code generates

## Next Steps

1. ✅ Complete the 5-minute Quick Start above
2. 📖 Read QUICKSTART.md for more examples
3. 📚 Read README.md for full documentation
4. ⚙️ Explore Settings to understand configuration
5. 🚀 Start generating code!

## Getting Help

### Ollama Issues
- Official Docs: https://ollama.ai
- Check if running: `ollama list`

### DeepSeek Coder Issues
- GitHub: https://github.com/deepseek-ai/deepseek-coder

### Mistral Issues
- Official Site: https://mistral.ai

### Next.js Issues
- Docs: https://nextjs.org
- Discord: https://discord.gg/nextjs

## Key Insights

### What Makes Cortex Different?

1. **Local-First**: All processing happens on your machine
2. **No Cloud**: No API keys, no subscriptions, no limits
3. **Fast**: Instant feedback, no waiting for cloud APIs
4. **Private**: Your code never leaves your computer
5. **Customizable**: Adjust models and settings easily
6. **Beautiful**: Minimal design that doesn't get in the way

### Best Practices

✅ **Do:**
- Start with simple tasks and expand
- Review all generated code before using in production
- Iterate - refine prompts for better results
- Use appropriate language setting
- Check Settings if anything seems wrong

❌ **Don't:**
- Trust generated code without review
- Use production models for sensitive code (without review)
- Assume first generation is perfect
- Forget to save/download important code
- Run Cortex without Ollama running

## Advanced Usage

### Custom Prompts
The system prompts are optimized, but you can:
- Edit system prompts in `lib/constants.ts` if needed
- Modify generation/review behavior per your needs

### Additional Models
Want to try other Ollama models?
1. Pull new model: `ollama pull modelname`
2. Go to Settings in Cortex
3. Enter model name exactly as shown in `ollama list`

### Export Options
- **Download**: Saves as `.js`, `.ts`, `.py`, etc.
- **Copy**: Copies to clipboard with one click
- **Manual**: Copy-paste from the code panel

## FAQ

**Q: Can I use Cortex without internet?**
A: Yes! Everything runs locally. Internet only needed for initial setup.

**Q: Can I use different Ollama models?**
A: Yes! Configure any models you have installed via Settings.

**Q: Is my code secure?**
A: Yes! Code never leaves your computer. All processing is local.

**Q: Can I use Cortex on multiple machines?**
A: Yes, if you share Ollama across a network, though not recommended.

**Q: What if I don't have X: drive?**
A: Works fine! Models can be on your regular hard drive.

**Q: Can I modify the UI?**
A: Yes! This is open-source Next.js code - fully customizable.

---

## Summary

You now have **Cortex**, a powerful local AI interface for:
- 🔧 Code generation with DeepSeek Coder
- 📋 Intelligent code review with Mistral  
- 🎨 Beautiful, minimal UI
- ⚡ Instant local processing
- 🔒 Complete privacy

### Your Next Move:

**Open your terminal and run:**

```bash
cd cortex
npm install
npm run dev
```

Then visit: **http://localhost:3000**

**That's it!** You're ready to generate and review code.

---

## Support Files

- **START_HERE.md** ← You are reading this
- **QUICKSTART.md** - 5-minute guide
- **README.md** - Full documentation
- **SETUP_GUIDE.md** - Detailed setup
- **DELIVERY.md** - Technical overview

Read them in order for best understanding!

---

**Cortex**: The intelligent interface for your local AI models.

No cloud. No limits. Just code.

**Let's build something amazing!** 🚀

---

*Questions? Check the other documentation files or review the code comments for guidance.*
