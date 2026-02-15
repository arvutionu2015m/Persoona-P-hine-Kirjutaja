
import { GoogleGenAI } from "@google/genai";
import { Persona, Tone } from "../types";

export const adaptText = async (text: string, persona: Persona, tone: Tone): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is not configured.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `
    Ülesanne: Kohanda sisendtekst konkreetsele sihtrühmale (persoonale).
    
    SIHTRÜHM: ${persona.name} (${persona.role})
    DEMOGRAAFIA: ${persona.demographics}
    HUVID: ${persona.interests}
    VAJADUSED: ${persona.needs}
    SUHTLUSSTIIL: ${persona.communicationStyle}
    SOOVITUD TOON: ${tone}
    
    REEGLID:
    1. Säilita algse teksti peamine sõnum ja faktid.
    2. Kasuta täpselt kirjeldatud SUHTLUSSTIILI.
    3. Arvesta sihtrühma VAJADUSTE ja HUVIDEGA rõhuasetuste seadmisel.
    4. Väljund peab olema samas keeles mis sisend (eesti keel).
    5. Ära lisa selgitusi, väljasta ainult kohandatud tekst.
    
    ALGNE TEKST:
    "${text}"
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.75,
        topP: 0.95,
        topK: 64,
      }
    });

    if (!response.text) {
      throw new Error("Mudel ei tagastanud vastust.");
    }

    return response.text.trim();
  } catch (error) {
    console.error("Gemini API error:", error);
    throw error;
  }
};
