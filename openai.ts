import OpenAI from "openai";

// Validate API key
if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY environment variable is required. Please set it in your Replit secrets.");
}

// Check if API key is properly configured
const apiKey = process.env.OPENAI_API_KEY;
const isTestApiKey = apiKey.length < 40 || apiKey.startsWith('123456') || apiKey === 'test' || apiKey === 'placeholder';

// Only log configuration status in development
if (process.env.NODE_ENV === 'development') {
  console.log(`[OpenAI] API key configured: ${isTestApiKey ? 'test/placeholder' : 'production'}`);
}

const openai = new OpenAI({ 
  apiKey: apiKey 
});

export interface ChatResponse {
  content: string;
  role: 'assistant';
}

export async function generateChatResponse(
  userMessage: string,
  conversationHistory: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>
): Promise<ChatResponse> {
  // If using a test/placeholder API key, provide mock responses for testing
  if (isTestApiKey) {
    console.log(`[OpenAI] Using mock response for test API key`);
    
    // Generate a helpful mock response based on the user's message
    const mockResponses = {
      photography: "Here are some great product photography tips: 1) Use natural lighting when possible, 2) Choose a clean, simple background, 3) Take photos from multiple angles, 4) Ensure your product is clean and well-positioned. Would you like more specific advice for your product type?",
      lighting: "For lighting, I recommend using soft, diffused light to avoid harsh shadows. Window light works great, or you can use a lightbox. Position the light source at a 45-degree angle to your product for the best results. Avoid direct flash as it can create unwanted reflections.",
      camera: "For jewelry photography, use a macro lens if possible, shoot at f/8-f/11 for sharp focus, use a tripod to prevent camera shake, and consider focus stacking for extremely detailed shots. A polarizing filter can help reduce reflections on shiny surfaces.",
      default: "I'm here to help with your product photography questions! I can assist with lighting techniques, camera settings, composition tips, and understanding our different photography styles. What specific aspect of product photography would you like to learn about?"
    };

    let response = mockResponses.default;
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('tip') || lowerMessage.includes('help') || lowerMessage.includes('photography')) {
      response = mockResponses.photography;
    } else if (lowerMessage.includes('light')) {
      response = mockResponses.lighting;
    } else if (lowerMessage.includes('camera') || lowerMessage.includes('setting') || lowerMessage.includes('jewelry')) {
      response = mockResponses.camera;
    }
    
    return {
      content: response,
      role: 'assistant'
    };
  }
  
  try {
    const systemMessage = {
      role: "system" as const,
      content: `You are a helpful AI assistant for Exioraa, an AI-powered product photography service. 
      
      Help users with:
      - Questions about their product photography orders
      - Tips for better product photography
      - Understanding the different photography styles and categories available
      - General support and guidance about the platform
      - Troubleshooting common issues
      
      Available product categories: Fashion & Clothing, Jewelry & Accessories, Food & Beverages, Electronics & Gadgets, Beauty & Cosmetics, General Products.
      
      Be friendly, professional, and knowledgeable about product photography. If users ask about specific orders, let them know they can check their order status in their dashboard.`
    };

    const messages = [
      systemMessage,
      ...conversationHistory.slice(-10), // Keep last 10 messages for context
      { role: "user" as const, content: userMessage }
    ];

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages,
      max_tokens: 500,
      temperature: 0.7,
    });

    const assistantMessage = response.choices[0].message.content;
    
    if (!assistantMessage) {
      throw new Error("No response generated from OpenAI");
    }

    return {
      content: assistantMessage,
      role: 'assistant'
    };
  } catch (error) {
    console.error("OpenAI API Error:", error);
    
    // Provide more specific error messages
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        throw new Error("Invalid OpenAI API key. Please check your OPENAI_API_KEY in Replit secrets.");
      }
      if (error.message.includes('quota')) {
        throw new Error("OpenAI API quota exceeded. Please check your OpenAI account usage.");
      }
      if (error.message.includes('rate limit')) {
        throw new Error("OpenAI API rate limit exceeded. Please try again in a moment.");
      }
    }
    
    throw new Error("Failed to generate chat response. Please try again.");
  }
}