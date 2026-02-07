import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

export async function POST(req: Request) {
  if (!apiKey) {
    return NextResponse.json(
      { error: "Gemini API key is not configured" },
      { status: 500 }
    );
  }

  try {
    const { destination, days, budget, interests } = await req.json();

    if (!destination || !days || !budget || !interests) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    
    const prompt = `
      Create a comprehensive ${days}-day travel itinerary for a trip to ${destination}.
      Budget: ${budget}.
      Interests: ${interests.join(", ")}.

      Generate a structured JSON response with a day-by-day itinerary. 
      For each day, include a theme and activities for Morning, Afternoon, and Evening.
      Each activity should have a title, description, estimated cost (in the local currency or USD), and location.
      
      The output MUST be a valid JSON object with the following schema:
      {
        "itinerary": [
          {
            "day": number,
            "theme": string,
            "activities": [
              {
                "time": "Morning" | "Afternoon" | "Evening",
                "title": string,
                "description": string,
                "cost": string,
                "location": string
              }
            ]
          }
        ]
      }

      Do not include any markdown formatting like \`\`\`json or \`\`\`. Just return the raw JSON string.
    `;

    // List of models to try in order of preference
    // User requested gemini-2.5-flash, but we fallback to stable models if not available
    const modelsToTry = [
      "gemini-2.5-flash", 
      "gemini-2.0-flash-exp", 
      "gemini-1.5-flash", 
      "gemini-1.5-pro",
      "gemini-pro"
    ];

    let result;
    let successModel = "";

    for (const modelName of modelsToTry) {
      try {
        console.log(`Attempting to generate with model: ${modelName}`);
        // Note: The SDK defaults to v1beta. To force v1, we would need to check SDK capabilities 
        // or use the REST API directly, but gemini-pro works on v1.
        // For now, we rely on the SDK's default handling.
        const model = genAI.getGenerativeModel({ model: modelName });
        result = await model.generateContent(prompt);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        successModel = modelName;
        break; // If successful, exit the loop
      } catch (error) {
        console.warn(`${modelName} failed:`, (error as Error).message);
        // Continue to the next model
      }
    }

    if (!result) {
      throw new Error("All model attempts failed");
    }
    
    const response = await result.response;
    const text = response.text();

    // Clean up potential markdown code blocks if the model adds them despite instructions
    const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();

    try {
      const jsonData = JSON.parse(cleanedText);
      return NextResponse.json(jsonData);
    } catch (parseError) {
      console.error("JSON Parse Error:", parseError);
      return NextResponse.json(
        { error: "Failed to parse itinerary", raw: text },
        { status: 500 }
      );
    }

  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate itinerary" },
      { status: 500 }
    );
  }
}
