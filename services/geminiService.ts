import { GoogleGenAI } from "@google/genai";

// We assume process.env.API_KEY is available in the execution environment.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateLinkedInPost = async (title: string, description: string): Promise<string> => {
  if (!API_KEY) {
    return "Error: API_KEY is not configured. Please set the environment variable.";
  }
  
  const prompt = `
    Act as a professional social media content creator specializing in LinkedIn.
    Your task is to generate a compelling and professional LinkedIn post.
    
    The post should be based on the following information:
    - **Title of content:** ${title}
    - **Description of content:** ${description}
    
    Guidelines for the post:
    - Start with a strong hook to grab attention.
    - Elaborate on the key points from the description.
    - Maintain a professional and engaging tone.
    - Use relevant hashtags to increase reach (3-5 hashtags).
    - End with a clear call-to-action or a thought-provoking question.
    - Format the post with clear paragraphs and spacing for readability.
    - Do not include placeholders like "[Your Link Here]".
    - The entire output should be just the post content, with no introductory or concluding text from you as the AI.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    return response.text;
  } catch (error) {
    console.error("Error generating LinkedIn post:", error);
    // Provide a user-friendly error message
    if (error instanceof Error && error.message.includes('API key not valid')) {
        return "Sorry, the API key is invalid. Please check the configuration.";
    }
    return "Sorry, an error occurred while generating the post. Please try again.";
  }
};
