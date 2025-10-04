
import React from 'react';
import type { ImageSource, Orientation, Scene } from '../types';
import { ImageInput } from './ImageInput';
import { PRESET_SCENES } from '../constants';
import { GenerateIcon } from './Icon';

interface ControlsPanelProps {
  productSource: ImageSource;
  setProductSource: (source: ImageSource) => void;
  modelSource: ImageSource;
  setModelSource: (source: ImageSource) => void;
  instruction: string;
  setInstruction: (instruction: string) => void;
  orientation: Orientation;
  setOrientation: (orientation: Orientation) => void;
  selectedScene: Scene | null;
  setSelectedScene: (scene: Scene | null) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const ControlsPanel: React.FC<ControlsPanelProps> = ({
  productSource,
  setProductSource,
  modelSource,
  setModelSource,
  instruction,
  setInstruction,
  orientation,
  setOrientation,
  selectedScene,
  setSelectedScene,
  onGenerate,
  isLoading,
}) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg space-y-8 h-full">
      <ImageInput label="Product" source={productSource} setSource={setProductSource} />
      <ImageInput label="Model" source={modelSource} setSource={setModelSource} />
      
      <div>
        <label htmlFor="instruction" className="block text-sm font-bold text-gray-700 mb-2">
          3. Instruction
        </label>
        <textarea
          id="instruction"
          rows={4}
          className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150"
          placeholder="e.g., The model is holding the product and smiling at the camera."
          value={instruction}
          onChange={(e) => setInstruction(e.target.value)}
        />
      </div>

      <div>
        <h3 className="block text-sm font-bold text-gray-700 mb-2">4. Orientation</h3>
        <div className="flex space-x-2">
          {['landscape', 'portrait'].map((o) => (
            <button
              key={o}
              onClick={() => setOrientation(o as Orientation)}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
                orientation === o
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {o.charAt(0).toUpperCase() + o.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="block text-sm font-bold text-gray-700 mb-3">5. Preset Scene (Optional)</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3">
          {PRESET_SCENES.map((scene) => (
            <div
              key={scene.id}
              onClick={() => setSelectedScene(selectedScene?.id === scene.id ? null : scene)}
              className={`cursor-pointer rounded-lg border-2 p-2 text-center transition-all duration-200 group ${
                selectedScene?.id === scene.id ? 'border-indigo-500 bg-indigo-50' : 'border-transparent hover:border-gray-300'
              }`}
            >
              <img src={scene.thumbnail} alt={scene.name} className="w-full h-16 object-cover rounded-md mb-2" />
              <p className={`text-xs font-medium ${selectedScene?.id === scene.id ? 'text-indigo-700' : 'text-gray-600 group-hover:text-gray-800'}`}>
                {scene.name}
              </p>
            </div>
          ))}
        </div>
      </div>
      
      <button
        onClick={onGenerate}
        disabled={isLoading}
        className="w-full flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
      >
        <GenerateIcon />
        {isLoading ? 'Generating...' : 'Generate Creative'}
      </button>
    </div>
  );
};
