# Cortex Quick Start (5 Minutes)

Get Cortex running fast!

## Prerequisites Check

- [ ] Ollama installed and running (`ollama serve` in terminal)
- [ ] DeepSeek Coder pulled: `ollama pull deepseek-coder`
- [ ] Mistral pulled: `ollama pull mistral`
- [ ] Node.js installed (check: `node --version`)

## Installation

```bash
# 1. Navigate to cortex folder
cd path/to/cortex

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Visit **http://localhost:3000**

## First Generation

1. Click **"Get Started"** button
2. Type in the left panel: `Write a function that checks if a number is prime`
3. Click **"✨ Generate Code"**
4. Watch the code appear on the right
5. Click **"👁️ Review Code"** for feedback
6. Click **"⬇️ Download"** to save

## Tips

- **Verify Setup**: Go to Settings, confirm Ollama URL and model names
- **Copy Code**: Click 📋 to copy to clipboard instantly
- **Review First**: Always review generated code before using it
- **X: Drive**: If models are on external drive, ensure Ollama can access them

## Troubleshooting

| Problem | Solution |
|---------|----------|
| "Could not connect" | Ensure Ollama running: `ollama serve` |
| "Model not found" | Check Settings, verify names match `ollama list` |
| Port 3000 in use | Use different port: `npm run dev -- -p 3001` |
| npm not found | Install Node.js from nodejs.org |

## Next Steps

- Generate various types of code (Python, TypeScript, etc.)
- Use the Review feature to improve code quality
- Check Projects page to see generation history
- Adjust Settings for custom Ollama URLs or models

---

**Need more help?** See `SETUP_GUIDE.md` for detailed instructions.

Happy coding with Cortex! 🚀
