# Website Prompt Enhancer

Transform your rough website ideas into professional, actionable prompts using AI.

## Features

- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- ⚡ **AI-Powered** - Uses Groq's Mixtral model for intelligent prompt enhancement
- 📋 **Copy to Clipboard** - One-click copying of enhanced prompts
- 🚀 **Next.js 14** - Built with the latest Next.js features

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Groq API key (get one at [console.groq.com](https://console.groq.com))

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**

   Create a `.env.local` file in the root directory:
   ```bash
   GROQ_API_KEY=your_groq_api_key_here
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## How to Use

1. Enter your rough website idea in the text area
2. Click "Enhance My Prompt"
3. Wait for the AI to transform your idea
4. Copy the enhanced prompt and use it with any website builder

## Tech Stack

- **Framework:** Next.js 14 with App Router
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **AI:** Groq API (Mixtral model)
- **Language:** TypeScript

## Project Structure

```
website-prompt-enhancer/
├── app/
│   ├── api/
│   │   └── enhance/
│   │       └── route.ts       # API endpoint for Groq
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main page component
├── .env.local                 # Environment variables (create this)
└── package.json
```

## API Route

The `/api/enhance` endpoint:
- Accepts POST requests with a `{ idea: string }` body
- Calls Groq API with Mixtral-8x7b model
- Returns enhanced prompt in `{ enhanced: string }` format

## License

MIT
