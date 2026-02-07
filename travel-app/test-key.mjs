import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function testConnection() {
  console.log("🔍 Diagnosing Gemini API Connection...");

  // 1. Read API Key
  const envPath = path.join(__dirname, '.env.local');
  let apiKey = '';
  
  try {
    if (fs.existsSync(envPath)) {
      const envContent = fs.readFileSync(envPath, 'utf8');
      const match = envContent.match(/NEXT_PUBLIC_GEMINI_API_KEY=(.*)/);
      if (match) {
        apiKey = match[1].trim();
        // Remove quotes if present
        if ((apiKey.startsWith('"') && apiKey.endsWith('"')) || (apiKey.startsWith("'") && apiKey.endsWith("'"))) {
          apiKey = apiKey.slice(1, -1);
        }
      }
    }
  } catch (e) {
    console.error("❌ Error reading .env.local:", e.message);
    return;
  }

  if (!apiKey) {
    console.error("❌ API Key not found in .env.local");
    console.log("Please ensure .env.local exists and contains NEXT_PUBLIC_GEMINI_API_KEY=your_key");
    return;
  }

  console.log(`✅ Found API Key: ${apiKey.substring(0, 8)}...${apiKey.substring(apiKey.length - 4)}`);

  // 2. Test Generation
  const genAI = new GoogleGenerativeAI(apiKey);
  
  const modelsToTry = [
    "gemini-2.5-flash", 
    "gemini-2.0-flash-exp", 
    "gemini-1.5-flash", 
    "gemini-1.5-pro",
    "gemini-pro"
  ];
  
  for (const modelName of modelsToTry) {
    console.log(`\n🔄 Testing Model: ${modelName}...`);
    try {
      // Trying to force v1 if possible, though SDK defaults to v1beta usually.
      // Some versions of SDK allow apiVersion in params or constructor.
      // We will try standard initialization first.
      const model = genAI.getGenerativeModel({ model: modelName });
      const prompt = "Hello, are you working?";
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      console.log(`✅ Success! ${modelName} responded: "${text.slice(0, 50)}..."`);
      return; // Exit on first success
    } catch (error) {
      console.error(`❌ Failed to connect to ${modelName}`);
      console.error(`   Error: ${error.message}`);
    }
  }

  console.log("\n💡 Diagnosis: All models failed. The '404 Not Found' error usually means:");
  console.log("   1. The API Key is invalid.");
  console.log("   2. The 'Generative Language API' is not enabled in your Google Cloud Project.");
  console.log("   3. This API key does not have access to the requested models.");
}

testConnection();
