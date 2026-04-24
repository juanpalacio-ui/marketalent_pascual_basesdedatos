import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateProjectNarrative(title: string, problem: string, logic: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: `Eres un experto en comunicación técnica y estrategia de negocio. 
      Ayuda a un desarrollador a escribir la "Tesis del Proyecto" para su activo intelectual.
      
      Título: ${title}
      Problema que resuelve: ${problem}
      Lógica aplicada: ${logic}
      
      Escribe una narrativa persuasiva y profesional que explique el "por qué" de la solución, 
      el valor de negocio y la estrategia técnica. Evita tecnicismos innecesarios, enfócate en el impacto.`,
    });
    return response.text;
  } catch (error) {
    console.error("Error generating narrative:", error);
    return null;
  }
}
