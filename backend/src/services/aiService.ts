import { GoogleGenerativeAI } from "@google/generative-ai";
import crypto from "crypto";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing in .env");
}

const genAI = new GoogleGenerativeAI(apiKey);

interface Generate3DViewParams {
  imageBuffer: Buffer;
  mimeType: string;
  style: string;
  language: string;
}

export const aiService = {
  async generate3DView({
    imageBuffer,
    mimeType,
    style,
    language,
  }: Generate3DViewParams) {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const isEnglish = language === "en";

    const responseLanguageInstruction = isEnglish
      ? "Respond ONLY in English."
      : "Responde SOLO en español.";

    const invalidRoomWarning = isEnglish
      ? "The image does not correspond to a real interior room."
      : "La imagen no corresponde a una habitación real de interior.";

    const prompt = `
You are an expert interior designer.

${responseLanguageInstruction}

First determine whether the image shows a real interior room
such as a bedroom, living room, kitchen, dining room, study, or bathroom.

If the image does NOT show a real interior room, respond exactly in this JSON format:
{
  "isRoom": false,
  "title": "",
  "summary": "",
  "palette": [],
  "recommendations": [],
  "warning": "${invalidRoomWarning}"
}

If the image DOES show a real interior room, respond exactly in this JSON format:
{
  "isRoom": true,
  "title": "short concept name",
  "summary": "brief summary of maximum 80 words",
  "palette": ["color 1", "color 2", "color 3"],
  "recommendations": [
    "recommendation 1",
    "recommendation 2",
    "recommendation 3",
    "recommendation 4"
  ],
  "warning": ""
}

Rules:
- The requested style is: ${style}.
- The output language must be: ${language}.
- Keep the general structure and layout of the space.
- Do not invent elements that make no visual sense.
- Recommendations must be practical, clear, and concise.
- Return valid JSON only.
- Do not add any text outside the JSON.
`;

    console.log("mimeType:", mimeType);
    console.log("style:", style);
    console.log("language:", language);
    console.log("buffer size:", imageBuffer.length);

    const result = await model.generateContent({
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType,
                data: imageBuffer.toString("base64"),
              },
            },
          ],
        },
      ],
    });

    const response = await result.response;
    const text = response.text();

    console.log("raw model response:", text);

    let parsed: {
      isRoom: boolean;
      title: string;
      summary: string;
      palette: string[];
      recommendations: string[];
      warning: string;
    };

    try {
      const cleanedText = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);

      if (!jsonMatch) {
        throw new Error("No JSON object found in model response");
      }

      parsed = JSON.parse(jsonMatch[0]);
    } catch (error) {
      console.error("JSON parse error:", error);
      throw new Error("La respuesta del modelo no llegó en JSON válido");
    }

    return {
      resultId: crypto.randomUUID(),
      renderedImage: null,
      ...parsed,
    };
  },
};