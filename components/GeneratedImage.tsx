
import React from 'react';

interface GeneratedImageProps {
  imageUrl: string;
  onReset: () => void;
  onRegenerate: () => void;
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

const ResetIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
    </svg>
);

const RegenerateIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 3a1 1 0 011 1v1.101a7.002 7.002 0 015.338 11.285 1 1 0 11-1.666-.99A5.002 5.002 0 006.93 7.5H9a1 1 0 110 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm0 14a1 1 0 01-1-1v-1.101a7.002 7.002 0 01-5.338-11.285 1 1 0 111.666.99A5.002 5.002 0 0013.07 12.5H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 01-1 1h-5z" clipRule="evenodd" />
    </svg>
);


export const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageUrl, onReset, onRegenerate }) => {
  return (
    <div className="w-full max-w-3xl flex flex-col items-center animate-fade-in">
      <h2 className="text-3xl font-bold mb-6 text-center bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">Your Couple Photo is Ready!</h2>
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl shadow-purple-900/40 mb-8">
        <img src={imageUrl} alt="Generated couple" className="w-full h-full object-cover" />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <button
          onClick={onRegenerate}
          className="flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105"
        >
          <RegenerateIcon />
          Regenerate
        </button>
        <a
          href={imageUrl}
          download="couplegen-photo.png"
          className="flex items-center justify-center bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105"
        >
          <DownloadIcon />
          Download
        </a>
        <button
          onClick={onReset}
          className="flex items-center justify-center bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-8 rounded-lg transition-transform transform hover:scale-105"
        >
          <ResetIcon />
          Create Another
        </button>
      </div>
    </div>
  );
};
