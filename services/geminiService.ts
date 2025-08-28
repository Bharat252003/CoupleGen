import { GoogleGenAI, Modality } from "@google/genai";

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });

  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
};

export const generateCoupleImage = async (
  maleFile: File,
  femaleFile: File,
  userPrompt: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const maleImagePart = await fileToGenerativePart(maleFile);
  const femaleImagePart = await fileToGenerativePart(femaleFile);
  
  const defaultScene = "a romantic, professional-grade 4K photograph with a soft, cinematic background.";
  const finalPrompt = `
    Create a single, photorealistic, 4K image of a couple.
    The man in the image MUST have the exact facial features from the first image provided (the male).
    The woman in the image MUST have the exact facial features from the second image provided (the female).
    IMPORTANT: Both individuals should be facing forward, looking towards the camera, to ensure their faces are clearly visible and accurately represented.
    Blend them naturally and realistically into a new, cohesive scene.
    The scene should be: ${userPrompt || defaultScene}.
    Do NOT create a collage or two separate images. The final output must be a single photograph of the couple together.
  `;

  const textPart = { text: finalPrompt };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image-preview',
    contents: {
      parts: [maleImagePart, femaleImagePart, textPart],
    },
    config: {
      responseModalities: [Modality.IMAGE, Modality.TEXT],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      const base64ImageBytes = part.inlineData.data;
      const mimeType = part.inlineData.mimeType;
      return `data:${mimeType};base64,${base64ImageBytes}`;
    }
  }

  throw new Error("No image was generated in the response.");
};
