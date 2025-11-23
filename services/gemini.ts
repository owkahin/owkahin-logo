import { GoogleGenAI } from "@google/genai";
import { LogoSettings, LogoStyle, ColorPalette, LogoConcept } from "../types";

// Helper to construct the prompt based on user settings
const constructPrompt = (settings: LogoSettings): string => {
  const { brandName, tagline, style, colorPalette, concept, background } = settings;

  let prompt = `Design a high-quality, professional real estate logo for a company named "${brandName}". `;
  
  if (tagline) {
    prompt += `Include the tagline "${tagline}" in a smaller, complementary font. `;
  }

  // Style instruction
  switch (style) {
    case LogoStyle.MINIMALIST:
      prompt += "The style should be minimalist, clean, using thin lines and negative space. Less is more. ";
      break;
    case LogoStyle.LUXURY:
      prompt += "The style should be luxurious, high-end, elegant, using serif fonts and sophisticated detailing. ";
      break;
    case LogoStyle.MODERN:
      prompt += "The style should be modern, tech-forward, using geometric shapes and sans-serif fonts. ";
      break;
    case LogoStyle.CLASSIC:
      prompt += "The style should be traditional, trustworthy, perhaps resembling a crest or established seal. ";
      break;
    case LogoStyle.BOLD:
      prompt += "The style should be bold, confident, thick lines, high impact. ";
      break;
  }

  // Concept instruction
  switch (concept) {
    case LogoConcept.MONOGRAM:
      prompt += `Focus on a creative monogram incorporating the letter "${brandName.charAt(0)}". `;
      break;
    case LogoConcept.BUILDING:
      prompt += "Incorporate a stylized icon of a building, skyline, or roofline. ";
      break;
    case LogoConcept.ABSTRACT:
      prompt += "Use an abstract geometric shape that conveys stability and growth. ";
      break;
    case LogoConcept.KEY_HOME:
      prompt += "Subtly incorporate a house or key element into the design. ";
      break;
    case LogoConcept.TYPOGRAPHIC:
      prompt += "Focus strictly on custom typography without a separate icon. ";
      break;
  }

  // Color instruction
  prompt += `The color palette is ${colorPalette}. `;

  // Technical constraints for better output
  prompt += "The logo should be centered. ";
  
  if (background === 'white') {
    prompt += "Use a pure white background. ";
  } else if (background === 'dark') {
    prompt += "Use a dark, premium background (black or deep navy). ";
  } else {
    prompt += "Use a subtle gradient background. ";
  }

  prompt += "Ensure the text 'Owkahin' is legible and spelled correctly. Vector style illustration, 4k quality.";

  return prompt;
};

export const generateLogo = async (settings: LogoSettings): Promise<string | null> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const prompt = constructPrompt(settings);

    // Using gemini-2.5-flash-image as requested for standard generation
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        // Only 1:1 is standard for logos, but we can let it default
        imageConfig: {
          aspectRatio: "1:1",
        }
      }
    });

    // Iterate through parts to find the image
    if (response.candidates && response.candidates[0].content && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          const base64EncodeString = part.inlineData.data;
          // Determine mime type, default to png if not present (usually it is for this model)
          const mimeType = part.inlineData.mimeType || 'image/png';
          return `data:${mimeType};base64,${base64EncodeString}`;
        }
      }
    }
    
    console.error("No image data found in response");
    return null;

  } catch (error) {
    console.error("Error generating logo:", error);
    throw error;
  }
};
