
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ControlsPanel } from './components/ControlsPanel';
import { ResultDisplay } from './components/ResultDisplay';
import type { ImageSource, Orientation, Scene } from './types';
import { generateCreative } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';

export default function App() {
  const [productSource, setProductSource] = useState<ImageSource>({ type: 'upload', file: null, description: '', preview: null });
  const [modelSource, setModelSource] = useState<ImageSource>({ type: 'upload', file: null, description: '', preview: null });
  const [instruction, setInstruction] = useState<string>('');
  const [orientation, setOrientation] = useState<Orientation>('landscape');
  const [selectedScene, setSelectedScene] = useState<Scene | null>(null);

  const [generatedImages, setGeneratedImages] = useState<{ url: string; prompt: string }[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [followUpInstruction, setFollowUpInstruction] = useState<string>('');

  const constructPrompt = useCallback((currentInstruction: string) => {
    let parts: string[] = [];
    if (selectedScene) parts.push(selectedScene.prompt);
    parts.push(`Generate a ${orientation} image.`);
    parts.push(currentInstruction);
    if (productSource.type === 'description' && productSource.description) {
      parts.push(`Product: ${productSource.description}.`);
    }
    if (modelSource.type === 'description' && modelSource.description) {
      parts.push(`Model: ${modelSource.description}.`);
    }
    return parts.join(' ');
  }, [selectedScene, orientation, productSource, modelSource]);

  const handleGenerate = useCallback(async () => {
    if (!instruction || (!productSource.file && !productSource.description) || (!modelSource.file && !modelSource.description)) {
      setError('Please provide product, model, and instructions.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImages([]);

    try {
      const finalPrompt = constructPrompt(instruction);
      const productFile = productSource.type === 'upload' ? productSource.file : null;
      const modelFile = modelSource.type === 'upload' ? modelSource.file : null;

      const productB64 = productFile ? await fileToBase64(productFile) : null;
      const modelB64 = modelFile ? await fileToBase64(modelFile) : null;

      const result = await generateCreative({
        prompt: finalPrompt,
        productImage: productB64 ? { data: productB64, mimeType: productFile!.type } : null,
        modelImage: modelB64 ? { data: modelB64, mimeType: modelFile!.type } : null,
      });

      setGeneratedImages([{ url: result.imageUrl, prompt: finalPrompt }]);
      setFollowUpInstruction('');
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [instruction, productSource, modelSource, constructPrompt]);

  const handleRefine = useCallback(async () => {
    if (!followUpInstruction || generatedImages.length === 0) {
      setError('Please provide a follow-up instruction.');
      return;
    }
    
    setIsLoading(true);
    setError(null);

    try {
      const lastImage = generatedImages[generatedImages.length - 1];
      const lastImageResponse = await fetch(lastImage.url);
      const lastImageBlob = await lastImageResponse.blob();
      const lastImageBase64 = await fileToBase64(new File([lastImageBlob], "lastImage.png", {type: lastImageBlob.type}));
      
      const result = await generateCreative({
        prompt: followUpInstruction,
        baseImage: { data: lastImageBase64, mimeType: lastImageBlob.type },
      });

      setGeneratedImages(prev => [...prev, { url: result.imageUrl, prompt: followUpInstruction }]);
      setFollowUpInstruction('');

    } catch (e) {
        console.error(e);
        setError(e instanceof Error ? e.message : 'An unknown error occurred during refinement.');
    } finally {
        setIsLoading(false);
    }

  }, [followUpInstruction, generatedImages]);

  return (
    <div className="bg-gray-50 min-h-screen text-gray-800">
      <Header />
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-4 sm:p-8 max-w-screen-2xl mx-auto">
        <div className="lg:col-span-1">
          <ControlsPanel
            productSource={productSource}
            setProductSource={setProductSource}
            modelSource={modelSource}
            setModelSource={setModelSource}
            instruction={instruction}
            setInstruction={setInstruction}
            orientation={orientation}
            setOrientation={setOrientation}
            selectedScene={selectedScene}
            setSelectedScene={setSelectedScene}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />
        </div>
        <div className="lg:col-span-2">
          <ResultDisplay
            images={generatedImages}
            isLoading={isLoading}
            error={error}
            followUpInstruction={followUpInstruction}
            setFollowUpInstruction={setFollowUpInstruction}
            onRefine={handleRefine}
          />
        </div>
      </main>
    </div>
  );
}
