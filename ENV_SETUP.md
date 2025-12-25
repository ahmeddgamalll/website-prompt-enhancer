# Environment Variables Setup

Create a `.env.local` file in the root directory with your Groq API key:

```
GROQ_API_KEY=your_groq_api_key_here
```

**Note:** This file is already in `.gitignore` and won't be committed to version control.

## Getting Your Groq API Key

1. Visit [console.groq.com](https://console.groq.com)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy and paste it into `.env.local`

After creating the file, restart your development server:
```bash
npm run dev
```
