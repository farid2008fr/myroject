
import React, { useState, useCallback } from 'react';
import { toBase64 } from '../utils/fileUtils';
import { removeImageBackground } from '../services/geminiService';
import FileUpload from './FileUpload';
import ResultDisplay from './ResultDisplay';
import Loader from './Loader';

const ImageProcessor: React.FC = () => {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [processedImageUrl, setProcessedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setImageFile(file);
      setOriginalImageUrl(URL.createObjectURL(file));
      setProcessedImageUrl(null);
      setError(null);
    } else {
      setError('Please select a valid image file.');
      setImageFile(null);
      setOriginalImageUrl(null);
    }
  };

  const handleRemoveBackground = useCallback(async () => {
    if (!imageFile) return;

    setIsLoading(true);
    setError(null);
    setProcessedImageUrl(null);

    try {
      const base64Data = await toBase64(imageFile);
      const resultBase64 = await removeImageBackground(base64Data, imageFile.type);
      
      if (resultBase64) {
        setProcessedImageUrl(`data:image/png;base64,${resultBase64}`);
      } else {
        throw new Error('The AI could not process this image. Please try another one.');
      }
    } catch (err) {
      console.error(err);
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(`Failed to remove background. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [imageFile]);

  return (
    <div className="space-y-6">
      <FileUpload onFileChange={handleFileChange} fileName={imageFile?.name} accept="image/*" />

      {error && (
        <div className="bg-red-900/50 text-red-300 border border-red-700 rounded-lg p-4 text-center">
          <p>{error}</p>
        </div>
      )}

      {(originalImageUrl || processedImageUrl) && !isLoading && (
        <ResultDisplay originalSrc={originalImageUrl} processedSrc={processedImageUrl} />
      )}

      {isLoading && <Loader message="Our AI is working its magic... this may take a moment." />}

      <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <button
          onClick={handleRemoveBackground}
          disabled={!imageFile || isLoading}
          className="w-full sm:w-auto px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-lg hover:bg-indigo-500 disabled:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105"
        >
          {isLoading ? 'Processing...' : 'Remove Background'}
        </button>
        {processedImageUrl && (
          <a
            href={processedImageUrl}
            download={`bg-removed-${imageFile?.name.split('.')[0] || 'image'}.png`}
            className="w-full sm:w-auto text-center px-8 py-3 bg-green-600 text-white font-bold rounded-lg shadow-lg hover:bg-green-500 transition-all duration-300 ease-in-out transform hover:scale-105"
          >
            Download Image
          </a>
        )}
      </div>
    </div>
  );
};

export default ImageProcessor;
