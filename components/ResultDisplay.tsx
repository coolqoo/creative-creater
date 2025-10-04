
import React from 'react';
import { Spinner } from './Spinner';
import { RefineIcon } from './Icon';

interface ResultDisplayProps {
  images: { url: string; prompt: string }[];
  isLoading: boolean;
  error: string | null;
  followUpInstruction: string;
  setFollowUpInstruction: (instruction: string) => void;
  onRefine: () => void;
}

const Placeholder: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h3 className="text-xl font-semibold">Your creative will appear here</h3>
        <p className="mt-2 max-w-sm">Fill in the details on the left and click "Generate Creative" to get started.</p>
    </div>
);


export const ResultDisplay: React.FC<ResultDisplayProps> = ({
  images,
  isLoading,
  error,
  followUpInstruction,
  setFollowUpInstruction,
  onRefine,
}) => {
  const lastImage = images.length > 0 ? images[images.length - 1] : null;

  return (
    <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg h-full flex flex-col">
      <div className="flex-grow bg-gray-100 rounded-lg flex items-center justify-center min-h-[300px] sm:min-h-[500px] relative overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 bg-white bg-opacity-80 flex flex-col items-center justify-center z-10">
            <Spinner />
            <p className="mt-4 text-gray-600 font-medium">Generating your creative...</p>
          </div>
        )}
        {error && (
          <div className="text-center text-red-600 p-4">
            <h3 className="font-bold">An error occurred</h3>
            <p className="text-sm">{error}</p>
          </div>
        )}
        {!isLoading && !error && images.length === 0 && <Placeholder />}
        {lastImage && (
            <img src={lastImage.url} alt={lastImage.prompt} className="w-full h-full object-contain" />
        )}
      </div>
      {images.length > 0 && !error && (
        <div className="mt-6">
          <label htmlFor="follow-up" className="block text-sm font-bold text-gray-700 mb-2">Refine your creative</label>
          <div className="flex items-center space-x-2">
            <input
              id="follow-up"
              type="text"
              className="flex-grow block w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150"
              placeholder="e.g., now add a beach ball"
              value={followUpInstruction}
              onChange={(e) => setFollowUpInstruction(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && !isLoading && onRefine()}
              disabled={isLoading}
            />
            <button
              onClick={onRefine}
              disabled={isLoading || !followUpInstruction}
              className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors duration-300 flex items-center"
            >
              <RefineIcon />
              Refine
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
