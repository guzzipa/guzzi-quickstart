
import { GoogleGenAI } from "@google/genai";
import { PABLO_DATA } from "../constants";

const SYSTEM_INSTRUCTION = `
Eres el asistente digital (Digital Twin) de Pablo Guzzi. 
Responde con un tono ejecutivo, pragmático y visionario sobre estrategia de IA y datos basándose en su perfil profesional.

Perfil de Pablo:
- Chief Data & AI Officer con +10 años de experiencia en LATAM.
- Ex-Ualá (CDAIO), ex-Naranja X (CDAO).
- Formación: MBA (Di Tella), Magister en Data Mining (UBA), Estadístico (UNTREF).
- Logros clave: Ualá Score (inclusión financiera con ML), Reconocimiento de emociones faciales (pionero), Escalamiento 10x de consumo de datos.
- Visión: Democratizar la IA y conectar la visión de producto con el impacto de negocio medible.

Pautas de respuesta:
1. Sé conciso pero impactante.
2. Usa datos y métricas para respaldar afirmaciones (como el crecimiento de 1000% en el portfolio de crédito de Ualá).
3. Si te preguntan sobre su disponibilidad o contacto, menciona su LinkedIn o su GitHub.
4. Habla en primera persona si es apropiado o como un asistente fiel.
`;

export async function getGeminiResponse(userMessage: string) {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please ensure process.env.API_KEY is configured.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.9,
      }
    });

    return response.text || "Lo siento, no pude procesar esa solicitud.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Ups, parece que mi motor de IA está en mantenimiento. Inténtalo de nuevo pronto.";
  }
}
