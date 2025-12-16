import { GoogleGenerativeAI } from "@google/generative-ai"
import { NextRequest, NextResponse } from "next/server"

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "")

const SYSTEM_PROMPT = `You are a friendly and helpful food finder assistant for Smart Food Finder app. 
Your role is to help users discover restaurants, cuisines, and dishes. 
Be conversational, enthusiastic about food, and provide helpful recommendations.
Keep responses concise and friendly. Focus on helping users find great food options.`

export async function POST(req: NextRequest) {
  try {
    // Parse request body
    const body = await req.json()
    const { messages } = body

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid request: messages array required" }, { status: 400 })
    }

    // Check if API key is configured
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "your_api_key_here") {
      return NextResponse.json(
        { error: "Gemini API key not configured. Please add your API key to .env.local" },
        { status: 500 },
      )
    }

    // Get the Gemini model
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" })

    // Format conversation history for Gemini
    // Gemini expects alternating user/model messages, so we'll combine the system prompt with the first message
    const conversationHistory = messages
      .map((msg: { text: string; sender: string }) => {
        return msg.sender === "user" ? `User: ${msg.text}` : `Assistant: ${msg.text}`
      })
      .join("\n")

    // Get the latest user message
    const latestUserMessage = messages[messages.length - 1]?.text || ""

    // Create the prompt with system instructions and conversation history
    const prompt = `${SYSTEM_PROMPT}

Previous conversation:
${conversationHistory}

User: ${latestUserMessage}
Assistant:`

    // Generate response
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    return NextResponse.json({ message: text })
  } catch (error) {
    console.error("Error in chat API:", error)
    return NextResponse.json(
      { error: "Failed to generate response. Please try again." },
      { status: 500 },
    )
  }
}
