
import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { Header } from './components/Header';
import { Spinner } from './components/Spinner';
import { GeneratedImage } from './components/GeneratedImage';
import { generateCoupleImage } from './services/geminiService';

const App: React.FC = () => {
  const [maleImage, setMaleImage] = useState<File | null>(null);
  const [femaleImage, setFemaleImage] = useState<File | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!maleImage || !femaleImage) {
      setError('Please upload both a male and a female photo.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const imageUrl = await generateCoupleImage(maleImage, femaleImage, prompt);
      setGeneratedImage(imageUrl);
    } catch (err) {
      console.error(err);
      setError('Failed to generate image. The model may be unable to process the request. Please try again with different images or prompt.');
    } finally {
      setIsLoading(false);
    }
  }, [maleImage, femaleImage, prompt]);

  const handleReset = () => {
    setMaleImage(null);
    setFemaleImage(null);
    setPrompt('');
    setGeneratedImage(null);
    setError(null);
    setIsLoading(false);
  };
  
  const isButtonDisabled = !maleImage || !femaleImage || isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="w-full max-w-6xl mx-auto flex-grow flex flex-col items-center">
        {!generatedImage && !isLoading && (
          <div className="w-full">
            <p className="text-center text-lg text-gray-400 mb-8 max-w-3xl mx-auto">
              Upload individual photos of a male and a female. Our AI will magically create a beautiful couple photo for you. Add an optional prompt for a custom scene!
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <ImageUploader label="Male Photo" gender="male" onFileChange={setMaleImage} onReset={handleReset} />
              <ImageUploader label="Female Photo" gender="female" onFileChange={setFemaleImage} onReset={handleReset} />
            </div>
            <div className="w-full max-w-3xl mx-auto mb-8">
              <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">Optional Prompt (e.g., "at the beach", "in Paris")</label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe the scene or style..."
                className="w-full bg-gray-800 border-2 border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all duration-300"
                rows={3}
              />
            </div>
            <div className="text-center">
              <button
                onClick={handleGenerate}
                disabled={isButtonDisabled}
                className={`px-12 py-4 text-lg font-bold rounded-lg transition-all duration-300 transform hover:scale-105 ${
                  isButtonDisabled
                    ? 'bg-gray-600 cursor-not-allowed text-gray-400'
                    : 'bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white shadow-lg'
                }`}
              >
                Generate Couple Photo
              </button>
            </div>
          </div>
        )}

        {isLoading && <Spinner />}
        
        {error && !isLoading && (
          <div className="text-center p-6 bg-red-900/50 border border-red-700 rounded-lg">
            <p className="text-red-300">{error}</p>
            <button onClick={handleReset} className="mt-4 px-6 py-2 bg-pink-600 hover:bg-pink-700 rounded-lg font-semibold">
              Start Over
            </button>
          </div>
        )}

        {generatedImage && !isLoading && (
          <GeneratedImage imageUrl={generatedImage} onReset={handleReset} onRegenerate={handleGenerate} />
        )}
      </main>
      <footer className="text-center text-gray-500 mt-8 text-sm">
        <p>&copy; {new Date().getFullYear()} CoupleGen. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;
