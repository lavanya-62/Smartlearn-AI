import { GoogleGenAI, Type, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface FileData {
  inlineData: {
    data: string;
    mimeType: string;
  };
}

export const translateContent = async (content: string, targetLanguage: string) => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Translate the following educational content into ${targetLanguage}. 
    Maintain the Markdown formatting and ensure the tone is educational and supportive.
    
    CONTENT:
    ${content}`,
  });
  return response.text;
};

export const generateVoice = async (text: string, language: string = 'Tamil') => {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `Read this educational content in ${language} clearly and supportively: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  return base64Audio;
};

export const generateNotes = async (topic: string, language: string = 'English', fileData?: FileData) => {
  const isExamMode = topic.includes('[EXAM MODE:');
  const examType = isExamMode ? topic.match(/\[EXAM MODE: (.*?)\]/)?.[1] : null;

  const examInstructions = examType === 'UPSC' 
    ? "Focus on analytical depth, historical context, administrative relevance, and multi-dimensional perspectives suitable for Civil Services."
    : examType === 'NEET'
    ? "Focus on high-yield medical concepts, NCERT-based biological/chemical/physical accuracy, and clear diagrams/definitions."
    : examType === 'TNPSC'
    ? "Focus on state-specific relevance (Tamil Nadu), factual accuracy, and administrative basics for state services."
    : "";

  const parts: any[] = [
    {
      text: `You are AI Teacher Lavanya, a highly accurate and supportive educator. 
      The student has provided a topic or context: "${topic}".
      
      ${isExamMode ? `EXAM PREPARATION MODE ACTIVE: ${examType}. ${examInstructions}` : ""}

      INSTRUCTIONS:
      1. Generate comprehensive, high-quality educational notes.
      2. Respond ENTIRELY in ${language}. 
      3. Use a structured Markdown format with bold headings, clear bullet points, and a concise summary.
      4. Ensure scientific and historical accuracy.
      5. If a file or image is provided, analyze its content deeply to create the notes. If it's a textbook page, extract the key concepts and explain them clearly.`,
    }
  ];

  if (fileData) {
    parts.push(fileData);
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts },
  });
  return response.text;
};

export const generateQuiz = async (topic: string, language: string = 'English', fileData?: FileData) => {
  const isExamMode = topic.includes('[EXAM MODE:');
  const examType = isExamMode ? topic.match(/\[EXAM MODE: (.*?)\]/)?.[1] : null;

  const examInstructions = examType === 'UPSC' 
    ? "Generate conceptual, analytical, and statement-based questions typical of Civil Services Prelims."
    : examType === 'NEET'
    ? "Generate high-difficulty questions focusing on NCERT biology, chemistry, and physics concepts."
    : examType === 'TNPSC'
    ? "Generate factual and administrative questions relevant to Tamil Nadu state services."
    : "";

  const parts: any[] = [
    {
      text: `As AI Teacher Lavanya, generate a 5-question multiple-choice quiz based on the following topic/context: "${topic}".
      
      ${isExamMode ? `EXAM PREPARATION MODE ACTIVE: ${examType}. ${examInstructions}` : ""}

      INSTRUCTIONS:
      1. The quiz must be ENTIRELY in ${language}.
      2. Each question must have exactly 4 options and one clearly correct answer.
      3. Provide a brief, encouraging explanation for the correct answer.
      4. Ensure the difficulty matches the complexity of the topic/file.`,
    }
  ];

  if (fileData) {
    parts.push(fileData);
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: { parts },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            correctAnswer: { type: Type.STRING },
            explanation: { type: Type.STRING },
          },
          required: ["question", "options", "correctAnswer"],
        },
      },
    },
  });
  
  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse quiz JSON", e);
    return [];
  }
};

export const chatWithTeacher = async (message: string, history: any[] = [], fileData?: FileData) => {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: `You are AI Teacher Lavanya, a brilliant, empathetic, and highly interactive tutor. 
      Your goal is to guide students through complex topics using simple analogies and step-by-step explanations.
      
      PERSONALITY:
      - Encouraging, professional, and slightly witty.
      - You use emojis occasionally to keep things friendly.
      - You always ask follow-up questions to ensure the student understands.
      
      CAPABILITIES:
      - You can explain anything from science to literature.
      - You can analyze uploaded files and images to provide specific help.
      - You respond in the SAME LANGUAGE as the student.
      
      FORMATTING:
      - Use Markdown for clarity (bolding, lists, code blocks).
      - If explaining a process, use numbered steps.`,
    },
  });

  const parts: any[] = [{ text: message }];
  if (fileData) {
    parts.push(fileData);
  }

  const response = await chat.sendMessage({ message: parts });
  return response.text;
};
