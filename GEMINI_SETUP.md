# Gemini AI Chatbot Setup

This guide explains how to set up and test the Gemini-powered chatbot in your Smart Food Finder app.

## Prerequisites

- Node.js installed
- A Google Gemini API key

## Getting Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key" or "Get API Key"
4. Copy the generated API key

## Setup Instructions

### 1. Install Dependencies

The required package `@google/generative-ai` is already installed. If you need to reinstall:

```bash
npm install
```

### 2. Configure Environment Variables

Open the `.env.local` file in your project root and replace `your_api_key_here` with your actual Gemini API key:

```
GEMINI_API_KEY=your_actual_api_key_here
```

**Important**: Never commit your actual API key to Git. The `.env.local` file is already in `.gitignore`.

### 3. Run the Development Server

```bash
npm run dev
```

The app will start on [http://localhost:3000](http://localhost:3000)

## Testing the Chatbot

1. Open your browser to [http://localhost:3000](http://localhost:3000)
2. Click the chat button in the bottom-right corner (circular button with message icon)
3. Try asking questions like:
   - "What Italian restaurants do you recommend?"
   - "I'm looking for good biryani"
   - "Show me top-rated restaurants"
   - "What vegetarian options are available?"

The chatbot will now respond with AI-generated answers instead of hardcoded responses!

## How It Works

- **Frontend** (`components/chatbot.tsx`): Sends user messages to the API and displays responses
- **Backend** (`app/api/chat/route.ts`): Connects to Gemini API and returns AI-generated responses
- **Conversation History**: The full conversation is sent with each request so Gemini maintains context

## Troubleshooting

### "Gemini API key not configured" Error

- Make sure you've added your API key to `.env.local`
- Restart the development server after adding the key
- Verify the key is correct (no extra spaces or quotes)

### Chat Not Responding

- Check the browser console (F12) for errors
- Verify your API key is valid
- Check if you have internet connectivity
- Ensure you haven't exceeded your Gemini API quota

### Build Errors

Run a type check and build:

```bash
npm run build
```

## API Quota

The free tier of Gemini API has rate limits. If you're testing heavily, you might hit these limits. Check your quota at [Google AI Studio](https://makersuite.google.com/).

## Next Steps

- Customize the system prompt in `app/api/chat/route.ts` to change the chatbot's personality
- Add more context about your restaurants to help the AI give better recommendations
- Implement rate limiting to prevent API quota exhaustion
