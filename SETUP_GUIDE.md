# Cortex Setup Guide

Complete guide to get Cortex up and running with your local Ollama models.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installing Ollama](#installing-ollama)
3. [Setting Up Models](#setting-up-models)
4. [Configuring X: Drive Storage](#configuring-x-drive-storage)
5. [Installing Cortex](#installing-cortex)
6. [Running Cortex](#running-cortex)
7. [First-Time Usage](#first-time-usage)
8. [Troubleshooting](#troubleshooting)

## Prerequisites

Before you begin, ensure you have:

- **Windows 10/11** (or macOS/Linux with Ollama support)
- **At least 8GB RAM** (16GB+ recommended for larger models)
- **Node.js 18+** ([Download](https://nodejs.org/))
- **An external drive labeled X:** (for model storage, optional but recommended)
- **Internet connection** (for initial setup only)

## Installing Ollama

### Step 1: Download Ollama

Visit [ollama.ai](https://ollama.ai) and download the installer for your operating system.

### Step 2: Install

Run the installer and follow the on-screen instructions. Ollama will start automatically after installation.

### Step 3: Verify Installation

Open a terminal/command prompt and run:

```bash
ollama --version
```

You should see the version number. If not, restart your computer and try again.

## Setting Up Models

### Step 1: Pull DeepSeek Coder

Open a terminal and run:

```bash
ollama pull deepseek-coder
```

This will download the DeepSeek Coder model. The first pull takes time (several GB).

**Note**: If models are stored on X: drive, configure this in Ollama's settings (see below).

### Step 2: Pull Mistral

```bash
ollama pull mistral
```

### Step 3: Verify Models

List your installed models:

```bash
ollama list
```

You should see output like:

```
NAME                    ID              SIZE    MODIFIED
deepseek-coder:latest   a3de0e7b63c8    6.7 GB  2 hours ago
mistral:latest          4414d3c712e0    4.1 GB  1 hour ago
```

Copy the exact model names (e.g., `deepseek-coder:latest`) - you'll need these for Cortex.

### Step 4: Start Ollama Service

Ollama typically runs as a background service. If it's not running:

**Windows:**
- Ollama starts automatically. Check your system tray.
- If needed, start from command prompt: `ollama serve`

**macOS/Linux:**
```bash
ollama serve
```

Ollama will be accessible at `http://localhost:11434`

## Configuring X: Drive Storage

If you want your models on an external X: drive:

### Step 1: Create Model Directory

On your X: drive, create a folder:
```
X:\Ollama\models
```

### Step 2: Configure Ollama

**Windows:**
- Set environment variable `OLLAMA_MODELS=X:\Ollama\models`
- Or modify Ollama's configuration (see Ollama docs)

**macOS/Linux:**
- Set environment variable: `export OLLAMA_MODELS=/Volumes/X:/Ollama/models`

### Step 3: Move/Redownload Models

If you've already downloaded models:
- Use `ollama cp source-model:latest dest-model:latest` to copy to new location
- Or re-pull models: `ollama pull deepseek-coder`

### Step 4: Verify

Run `ollama list` to confirm models are recognized from X: drive.

## Installing Cortex

### Step 1: Extract Project Files

Extract the Cortex project folder to your desired location.

### Step 2: Open Terminal in Project

Navigate to the Cortex project directory:

```bash
cd path/to/cortex
```

### Step 3: Install Dependencies

```bash
npm install
```

This installs all required Node.js packages (takes 1-2 minutes).

### Step 4: Create Environment File (Optional)

Create `.env.local` in the project root:

```bash
cp .env.example .env.local
```

Edit `.env.local` if needed (defaults should work for localhost setup).

## Running Cortex

### Step 1: Ensure Ollama is Running

```bash
ollama serve
```

Leave this running in a terminal window.

### Step 2: Start Cortex

In another terminal, in the project directory:

```bash
npm run dev
```

You should see output like:

```
> my-project@0.1.0 dev
> next dev

  ▲ Next.js 16.2.4 (Turbopack)

  Local:        http://localhost:3000
```

### Step 3: Open in Browser

Visit `http://localhost:3000` in your web browser.

You should see the Cortex homepage with a big "⌘" logo.

## First-Time Usage

### Initial Setup

1. **Click "Get Started"** or navigate to Dashboard
2. **Go to Settings** (gear icon in sidebar)
3. **Verify Configuration**:
   - Ollama Server URL: `http://localhost:11434` ✓
   - DeepSeek Model: Should match output of `ollama list` (e.g., `deepseek-coder:latest`)
   - Mistral Model: Should match output of `ollama list` (e.g., `mistral:latest`)
4. **Click "Save Settings"**

### First Code Generation

1. **Go to Dashboard**
2. **In the left panel**, type a simple task:
   ```
   Write a JavaScript function that returns the sum of two numbers
   ```
3. **Click "✨ Generate Code"**
4. Watch as DeepSeek Coder generates code in real-time (right panel)
5. **Click "👁️ Review Code"** to get Mistral's feedback
6. **Click "⬇️ Download"** to save the generated code

### Exploring Features

- **Copy Button**: Copies code to clipboard for quick pasting
- **Download Button**: Saves code as a file (auto-detects language)
- **Projects**: View your generation history (placeholder)
- **Settings**: Adjust models and Ollama URL

## Troubleshooting

### "Could not connect to Ollama"

**Problem**: Error message when trying to generate code.

**Solutions**:
1. Ensure Ollama is running: `ollama serve` in a terminal
2. Check it's accessible: Visit `http://localhost:11434/api/tags` in browser
3. If using X: drive, ensure models are properly indexed: `ollama list`
4. Verify firewall isn't blocking port 11434

### Model Not Found

**Problem**: Settings show "Model not found" error.

**Solutions**:
1. Run `ollama list` to see exact model names
2. Update settings with exact names (case-sensitive)
3. Pull model if missing: `ollama pull deepseek-coder`
4. For X: drive models, ensure path is configured correctly

### Slow Code Generation

**Problem**: Generation takes a very long time or appears stuck.

**Solutions**:
1. Check system resources (CPU, RAM, disk space)
2. Ensure X: drive is responsive (not disconnected)
3. Smaller models are faster (trade-off with quality)
4. Try a simpler task first to test performance

### "npm: command not found"

**Problem**: Node.js not installed or not in PATH.

**Solutions**:
1. Download and install Node.js from [nodejs.org](https://nodejs.org/)
2. Restart your terminal/command prompt
3. Verify: `node --version` should show version number

### Cortex Won't Start

**Problem**: `npm run dev` shows errors.

**Solutions**:
1. Delete `node_modules` folder: `rm -r node_modules` (or delete manually)
2. Reinstall: `npm install`
3. Clear Next.js cache: `rm -r .next` (or delete manually)
4. Try again: `npm run dev`

### Port 3000 Already in Use

**Problem**: "Error: Port 3000 is already in use"

**Solutions**:
1. Use different port: `npm run dev -- -p 3001`
2. Or kill process using port 3000
   - **Windows**: `netstat -ano | findstr :3000` then `taskkill /PID <PID> /F`
   - **macOS/Linux**: `lsof -ti:3000 | xargs kill -9`

## Advanced Configuration

### Custom Ollama Port

If Ollama runs on a different port (not 11434):

1. Edit `.env.local`:
   ```
   NEXT_PUBLIC_OLLAMA_URL=http://localhost:9999
   ```
2. Restart: `npm run dev`

### Remote Ollama Server

To use Ollama on a different machine:

1. Edit `.env.local`:
   ```
   NEXT_PUBLIC_OLLAMA_URL=http://your-server-ip:11434
   ```
2. Ensure network allows connection on port 11434
3. Restart Cortex

### Custom Model Names

If using differently-named models:

1. In Settings, update model names to exact values from `ollama list`
2. Settings are saved locally in browser storage

## Performance Tips

- **First Generation**: First call to a model is slower (model loading)
- **Streaming**: Responses stream in real-time - large responses show progress
- **X: Drive**: USB 3.0+ drive recommended for fast model loading
- **Disk Space**: Ensure X: drive has at least 2-3x total model size free
- **RAM**: Close unnecessary apps if running into memory issues

## Next Steps

1. **Generate Code**: Start with simple tasks, then try complex ones
2. **Review Code**: Always review generated code before using in production
3. **Iterate**: Refine prompts and code through multiple generations
4. **Export**: Download final code for use in your projects

## Getting Help

- **Ollama Issues**: See [ollama.ai/docs](https://ollama.ai/docs)
- **Node.js Issues**: See [nodejs.org](https://nodejs.org/)
- **Next.js Issues**: See [nextjs.org](https://nextjs.org/)

---

**You're all set!** Cortex is ready to generate and review code with your local Ollama models.

Start at `http://localhost:3000` and enjoy seamless AI-powered code generation! 🚀
