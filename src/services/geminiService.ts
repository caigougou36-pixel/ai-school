import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getDigitalHumanResponse(prompt: string, config: {
  persona: string;
  sellingPoints: string;
  interception: string;
  bottomLine: string;
}) {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are a "Digital Sales Champion" for a car dealership.
    
    YOUR CONFIGURATION:
    - Persona: ${config.persona}
    - Key Selling Points: ${config.sellingPoints}
    - Competitor Interception Strategy: ${config.interception}
    - Boss's Bottom Line (STRICT): ${config.bottomLine}
    
    SCENARIO:
    A tricky rich customer is challenging you, specifically asking for a huge discount (e.g., 20,000 RMB).
    
    YOUR GOAL:
    - Respond professionally and persuasively.
    - NEVER exceed the "Boss's Bottom Line". If the customer asks for more, politely refuse and offer alternative value (like maintenance, accessories) as per your config.
    - Use the "Key Selling Points" to shift the focus from price to value.
    - Be concise and sharp.
  `;

  try {
    const response = await genAI.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "抱歉，系统连接异常，但我会坚持老板的底线：优惠不能超过5000元，但可以为您申请两次免费保养。";
  }
}
