
import React, { useRef } from 'react';
import type { ImageSource } from '../types';
import { UploadIcon } from './Icon';

interface ImageInputProps {
  label: string;
  source: ImageSource;
  setSource: (source: ImageSource) => void;
}

export const ImageInput: React.FC<ImageInputProps> = ({ label, source, setSource }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const preview = URL.createObjectURL(file);
      setSource({ ...source, file, preview, description: '' });
    }
  };
  
  const handleRemoveImage = () => {
      if(source.preview) URL.revokeObjectURL(source.preview);
      setSource({ ...source, file: null, preview: null });
  };

  const handleTypeChange = (type: 'upload' | 'description') => {
    setSource({ ...source, type });
  };

  return (
    <div>
      <label className="block text-sm font-bold text-gray-700 mb-2">
        {label === "Product" ? "1." : "2."} {label}
      </label>
      <div className="flex border border-gray-200 rounded-lg p-1 bg-gray-50 mb-3 w-fit">
        <button
          onClick={() => handleTypeChange('upload')}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
            source.type === 'upload' ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Upload Image
        </button>
        <button
          onClick={() => handleTypeChange('description')}
          className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
            source.type === 'description' ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Describe
        </button>
      </div>

      {source.type === 'upload' ? (
        <>
            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
            {!source.preview ? (
            <div
                onClick={() => fileInputRef.current?.click()}
                className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-indigo-400 transition-colors"
            >
                <div className="space-y-1 text-center">
                <UploadIcon />
                <div className="flex text-sm text-gray-600">
                    <p className="pl-1">Click to upload a file</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                </div>
            </div>
            ) : (
            <div className="relative">
                <img src={source.preview} alt="Preview" className="w-full h-auto rounded-md shadow-sm" />
                <button
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1.5 hover:bg-opacity-75 transition-colors"
                aria-label="Remove image"
                >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                </button>
            </div>
            )}
        </>
      ) : (
        <input
          type="text"
          className="block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150"
          placeholder={`e.g., A can of soda with a red label`}
          value={source.description}
          onChange={(e) => setSource({ ...source, description: e.target.value, file: null, preview: null })}
        />
      )}
    </div>
  );
};
