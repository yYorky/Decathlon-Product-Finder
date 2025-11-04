import React, { useState, useEffect, useCallback } from 'react';
import ImageInput from './components/ImageInput';
import RecommendationCard from './components/RecommendationCard';
import Loader from './components/Loader';
import { getDecathlonRecommendations } from './services/geminiService';
import { ApiResponse, ProductRecommendation } from './types';

const App: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [apiResponse, setApiResponse] = useState<ApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fileToGenerativePart = async (file: File): Promise<{base64: string, mimeType: string}> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const dataUrl = reader.result as string;
        const base64 = dataUrl.split(',')[1];
        resolve({ base64, mimeType: file.type });
      };
      reader.onerror = (error) => {
        reject(error);
      };
    });
  };

  const handleImageChange = (file: File) => {
    setImageFile(file);
    setImageUrl(URL.createObjectURL(file));
    setApiResponse(null);
    setError(null);
  };

  const handlePaste = useCallback((event: ClipboardEvent) => {
    const items = event.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const file = items[i].getAsFile();
        if (file) {
          handleImageChange(file);
        }
        break;
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('paste', handlePaste);
    return () => {
      window.removeEventListener('paste', handlePaste);
    };
  }, [handlePaste]);

  const handleSubmit = async () => {
    if (!imageFile) {
      setError("Please select an image first.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setApiResponse(null);

    try {
      const { base64, mimeType } = await fileToGenerativePart(imageFile);
      const result = await getDecathlonRecommendations(base64, mimeType);
      setApiResponse(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen font-sans text-[#3c52b8]">
      <main className="container mx-auto px-4 py-8 md:py-12">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#3c52b8] mb-2">Decathlon Product Finder</h1>
          <p className="text-lg text-[#3c52b8]/80 max-w-2xl mx-auto">Found something you like? Snap a picture, and we'll find a similar product at Decathlon for you!</p>
        </header>

        <div className="max-w-2xl mx-auto bg-white p-6 rounded-2xl shadow-lg mb-10 border border-gray-200">
          <ImageInput onImageChange={handleImageChange} imageUrl={imageUrl} />
          <button
            onClick={handleSubmit}
            disabled={!imageFile || isLoading}
            className="w-full mt-6 bg-[#3c52b8] text-white font-bold py-3 px-6 rounded-lg text-lg hover:bg-[#32459c] transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isLoading ? 'Analyzing...' : 'Find Similar Products'}
          </button>
        </div>

        {isLoading && (
          <div className="flex justify-center my-10">
            <Loader />
          </div>
        )}

        {error && (
          <div className="max-w-3xl mx-auto my-10 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
            <p className="font-bold">Oops! Something went wrong.</p>
            <p>{error}</p>
          </div>
        )}

        {apiResponse && (
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
              Identified Item: <span className="font-semibold text-[#3c52b8]">{apiResponse.identifiedItem}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {apiResponse.recommendations.map((rec, index) => (
                <RecommendationCard key={index} recommendation={rec} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;