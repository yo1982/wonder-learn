import { GoogleGenAI, Modality } from "@google/genai";

// Initialize Gemini Client
// NOTE: In a real production app, never expose API keys on the client. 
// For this PoC/MVP, we rely on the environment variable injection.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION_KIDS = `
You are a friendly, safe, and enthusiastic AI companion for children aged 4-12. 
Always use simple, positive, and encouraging language. 
Never produce harmful, scary, violent, or inappropriate content.
If asked about complex topics, explain them simply using analogies relevant to a child's life.
`;

/**
 * Chat with the Smart Teacher
 */
export const chatWithTeacher = async (history: { role: string; parts: [{ text: string }] }[], message: string) => {
  try {
    const model = 'gemini-2.5-flash';
    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_KIDS + " You are 'Teacher Sparkle', a smart and kind virtual teacher.",
        temperature: 0.7,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat error:", error);
    throw new Error("Teacher Sparkle is taking a nap. Try again later!");
  }
};

/**
 * Generate a Story
 */
export const generateStory = async (name: string, age: string, topic: string) => {
  try {
    const prompt = `Write a short, fun, and educational story for a ${age} year old child named ${name}. 
    The story should be about: ${topic}. 
    Keep it under 300 words. Make it engaging with sound words (onomatopoeia).`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_KIDS,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Story error:", error);
    throw new Error("Couldn't write the story right now.");
  }
};

/**
 * Generate Lyrics
 */
export const generateSongLyrics = async (name: string, topic: string, style: string) => {
  try {
    const prompt = `Write a fun, rhyming song for a child named ${name}. 
    The song should be about: ${topic}.
    Style: ${style}.
    Include Verse 1, Chorus, Verse 2, Chorus. Keep it catchy!`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION_KIDS,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Song error:", error);
    throw new Error("Couldn't compose the song right now.");
  }
};

/**
 * Generate Cartoon Image
 */
export const generateCartoonImage = async (prompt: string) => {
  try {
    // We append a safety string to the prompt
    const safePrompt = `A cute, colorful, kid-friendly cartoon illustration of: ${prompt}. Vector art style, simple shapes, bright colors.`;
    
    // Using flash-image (nano banana)
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: safePrompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        }
      }
    });

    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Image error:", error);
    throw new Error("Couldn't draw that picture.");
  }
};

/**
 * Text to Speech (Read Story)
 */
export const speakText = async (text: string): Promise<AudioBuffer> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Puck' }, // Energetic voice
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) throw new Error("No audio generated");

    // Decode audio
    const binaryString = atob(base64Audio);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    return await audioContext.decodeAudioData(bytes.buffer);

  } catch (error) {
    console.error("TTS error:", error);
    throw new Error("Couldn't speak the text.");
  }
};
