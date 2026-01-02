
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { LanguageLevel, DailyGoal, Lesson } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getDailyGoals = async (): Promise<DailyGoal[]> => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Generate 3 logical Korean learning goals for today. 
  One must be 'Easy', one 'Medium', and one 'Challenging'.
  Each goal must relate to a feature on our site: 'hangul', 'grammar', 'levels', 'chat', 'flashcards', 'reading', 'writing'.
  Return JSON array: [{"text": "...", "difficulty": "Easy", "targetTab": "hangul", "completed": false}, ...]`;
  
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    return [
      { text: "Learn 5 new animals", difficulty: "Easy", targetTab: "flashcards", completed: false },
      { text: "Practice ordering coffee", difficulty: "Medium", targetTab: "chat", completed: false },
      { text: "Write a diary entry about your hobbies", difficulty: "Challenging", targetTab: "writing", completed: false }
    ];
  }
};

export const generateLesson = async (difficulty: string): Promise<Lesson> => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Generate a bite-sized Korean lesson for an English speaker at ${difficulty} level.
  Keep the structure similar to: { "id": "lesson-ai", "title": "AI Lesson Name", "category": "Grammar", "description": "...", "duration": "10 mins", "steps": [...] }
  Include 3-5 steps. Each step MUST have a clear 'title' and 'prompt' (the actual question or instruction for the user).
  Steps can be:
  - 'write': provide 'target' (word/char) and 'hint'.
  - 'read': provide 'target'.
  - 'grammar': provide 'options' for multiple choice and 'target' (the correct one).
  Make sure the 'prompt' is clear and encouraging!`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    throw new Error("Failed to generate lesson content.");
  }
};

export const markDrawing = async (base64Image: string, target: string): Promise<{status: 'PASS' | 'REJECT', reason: string}> => {
  // Upgraded to gemini-3-flash-preview for maximum vision intelligence to catch English/Latin characters.
  const model = 'gemini-3-flash-preview';
  
  const prompt = `Task: Critically evaluate Hangeul handwriting for: "${target}".
  Role: AN UNCOMPROMISING, ELITE CALLIGRAPHY MASTER.
  
  ZERO TOLERANCE POLICY (MANDATORY REJECTION):
  1. LATIN SCRIPT TRAP: If the user wrote ANY English/Latin letters (e.g. they wrote "heona", "k", "n", "a", "O", "B"), you MUST REJECT. This is a total logic failure.
  2. INCORRECT STRUCTURE: Hangeul is composed of strokes within square blocks. If the drawing is linear/cursive like English or is just a scribble/doodle, REJECT.
  3. SOUND VS SHAPE: Do not allow phonetic English spellings of the sound. Only the actual Korean Hangeul SHAPE is allowed.
  
  PASS CRITERIA:
  Only PASS if the drawing is unmistakably the Korean Hangeul character/block "${target}" with correct structural logic.
  
  Respond ONLY JSON: {"status": "PASS" | "REJECT", "reason": "Be extremely blunt. If they wrote in English, say: 'REJECTED. You wrote in English alphabet! Draw the Hangeul block logic only.'"}`;

  try {
    const imagePart = {
      inlineData: {
        mimeType: 'image/png',
        data: base64Image.split(',')[1],
      },
    };
    
    const response = await ai.models.generateContent({
      model,
      contents: { parts: [imagePart, { text: prompt }] },
      config: { 
        responseMimeType: "application/json",
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    
    const rawText = response.text || '';
    const jsonMatch = rawText.match(/\{[\s\S]*\}/);
    return JSON.parse(jsonMatch ? jsonMatch[0] : rawText);
  } catch (error) {
    return { status: 'REJECT', reason: "Logic engine timed out. Please try again." };
  }
};

export const getGrammarAnalysis = async (text: string): Promise<{feedback: string, corrected: string, tips: string}> => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Analyze the Korean grammar of: "${text}". 
  Provide feedback in English, a corrected version, and one specific logic tip.
  Return JSON: {"feedback": "...", "corrected": "...", "tips": "..."}`;
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || '{}');
  } catch {
    throw new Error("Grammar analysis failed.");
  }
};

export const getLyricBreakdown = async (text: string): Promise<string> => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Break down the logical meaning and grammar of this Korean text: "${text}". 
  Explain the particles used, the verb conjugations, and any cultural slang. Bullet points.`;
  try {
    const response = await ai.models.generateContent({ model, contents: prompt });
    return response.text || "Analysis unavailable.";
  } catch { return "Could not analyze text."; }
};

export const getChatResponse = async (
  scenarioTitle: string,
  role: string,
  level: LanguageLevel,
  history: { role: 'user' | 'model', text: string }[],
  userMessage: string
): Promise<string> => {
  const model = 'gemini-3-flash-preview';
  const systemInstruction = `
    You are roleplaying as a ${role} in a ${scenarioTitle} scenario.
    Formality level: ${level}.
    Rules: Respond in Korean. If the user makes a mistake (grammar, word choice, or formality level), explain the error in ENGLISH at the end of your message. 
    Always reply naturally based on what the user said. Use logic and context appropriate for a ${role}.
  `;
  const contents = [
    ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
    { role: 'user', parts: [{ text: userMessage }] }
  ];
  try {
    const response = await ai.models.generateContent({ model, contents, config: { systemInstruction } });
    return response.text || '';
  } catch (error) { return "Error connecting to AI logic engine."; }
};

export const getWordAnalysis = async (text: string): Promise<string> => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Analyze this Korean sentence: "${text}". Breakdown words with Meaning, Root, and Romanization. Concise English.`;
  try {
    const response = await ai.models.generateContent({ model, contents: prompt });
    return response.text || '';
  } catch { return "Could not analyze text."; }
};

export const detectAndTranslateLevel = async (text: string): Promise<{currentLevel: string, translations: Record<string, string>}> => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Identify level of: "${text}". Provide Banmal, Polite, Formal. JSON: {"currentLevel": "", "translations": {"Banmal": "", "Polite": "", "Formal": ""}}`;
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || '{}');
  } catch { throw new Error("Translation failed."); }
};

export const generateStory = async (difficulty: string): Promise<{title: string, korean: string, english: string}> => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Generate short story at ${difficulty} level. JSON: {"title": "", "korean": "", "english": ""}`;
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || '{}');
  } catch { throw new Error("Story generation failed."); }
};

export const getWritingMarking = async (text: string, setting: LanguageLevel, topic: string) => {
  const model = 'gemini-3-pro-preview';
  const prompt = `Topic: ${topic}, Setting: ${setting}. Text: "${text}". 
  Analyze writing. English feedback, corrected Korean, improvement goal.
  Return JSON: {"feedback": "...", "correctedText": "...", "improvement": "..."}`;
  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || '{}');
  } catch { throw new Error("Marking failed."); }
};

export const getHelpResponse = async (query: string): Promise<string> => {
  const model = 'gemini-3-flash-preview';
  const prompt = `Helpful Korean tutor. Answer: "${query}". Concise English.`;
  try {
    const response = await ai.models.generateContent({ model, contents: prompt });
    return response.text || "I'm sorry, I couldn't provide an answer.";
  } catch {
    return "Error connecting to AI tutor.";
  }
};
