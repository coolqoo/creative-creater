
import { GoogleGenAI, Modality } from '@google/genai';
import type { GenerateContentRequest, Part } from '@google/genai';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface ImageData {
    data: string;
    mimeType: string;
}

interface GenerateCreativeParams {
    prompt: string;
    productImage?: ImageData | null;
    modelImage?: ImageData | null;
    baseImage?: ImageData | null;
}

interface GenerateCreativeResult {
    imageUrl: string;
    text: string | null;
}

export const generateCreative = async ({
    prompt,
    productImage,
    modelImage,
    baseImage,
}: GenerateCreativeParams): Promise<GenerateCreativeResult> => {

    const parts: Part[] = [];

    if (baseImage) {
        parts.push({
            inlineData: {
                data: baseImage.data,
                mimeType: baseImage.mimeType,
            },
        });
    } else {
        if (productImage) {
            parts.push({
                inlineData: {
                    data: productImage.data,
                    mimeType: productImage.mimeType,
                },
            });
        }
        if (modelImage) {
            parts.push({
                inlineData: {
                    data: modelImage.data,
                    mimeType: modelImage.mimeType,
                },
            });
        }
    }
    
    parts.push({ text: prompt });

    const request: GenerateContentRequest = {
        model: 'gemini-2.5-flash-image',
        contents: { parts },
        config: {
            responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
    };

    const response = await ai.models.generateContent(request);

    let imageUrl: string | null = null;
    let text: string | null = null;

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
            const { data, mimeType } = part.inlineData;
            imageUrl = `data:${mimeType};base64,${data}`;
        } else if (part.text) {
            text = part.text;
        }
    }

    if (!imageUrl) {
        throw new Error("API did not return an image. It might have been blocked due to safety policies.");
    }

    return { imageUrl, text };
};
