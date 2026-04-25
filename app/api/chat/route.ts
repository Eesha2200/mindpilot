import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()
    
    // Get the LAST user message
    const lastMessage = messages[messages.length - 1]
    const userInput = lastMessage.content.toLowerCase()
    
    console.log("User said:", userInput) // This helps debug
    
    let reply = ""
    
    // Check what user said and respond differently
    if (userInput.includes("lonely")) {
      reply = "I'm sorry you're feeling lonely, Eesha. You're not alone. I'm here with you. Want to talk about what's on your mind? 🤗"
    }
    else if (userInput.includes("stress") || userInput.includes("exam")) {
      reply = "Exam stress is real! Take a deep breath. Break your study into small chunks. You've got this, yalla! 📚"
    }
    else if (userInput.includes("hello") || userInput.includes("hi") || userInput.includes("whats up")) {
      reply = "Hey Eesha! I'm here. How are you feeling today? 💚"
    }
    else if (userInput.includes("vent")) {
      reply = "Vent away. I'm listening. Tell me everything that's on your mind. 🫂"
    }
    else if (userInput.includes("sad")) {
      reply = "I hear you. Sadness is hard. Would you like to try a quick breathing exercise with me? 🧘"
    }
    else if (userInput.includes("good") || userInput.includes("great") || userInput.includes("happy")) {
      reply = "Masha'Allah! That's wonderful to hear! What's making you feel good today? 😊"
    }
    else {
      reply = `I hear you said: "${lastMessage.content}". Can you tell me more about that? I'm really listening. 🧠`
    }
    
    return NextResponse.json({ response: reply })
    
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json({ 
      response: "I'm here for you, Eesha. Can you tell me how you're feeling?" 
    })
  }
}