
//AIzaSyBhOH75vwTUjCprfg5YdKVdjNt7y1t6TKA

// Pehle terminal mein ye command chalayein: 
// npm install @google/generative-ai


import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyBhOH75vwTUjCprfg5YdKVdjNt7y1t6TKA"; 

async function runChat(prompt) {
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

  const result = await model.generateContent(prompt);
  const response = await result.response;
  console.log(response.text());
  return response.text();
  
}

export default runChat;