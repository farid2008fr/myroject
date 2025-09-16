
import React from 'react';

interface ResultDisplayProps {
  originalSrc: string | null;
  processedSrc: string | null;
}

const CheckerboardBackground: React.FC = () => {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"><rect width="10" height="10" x="0" y="0" fill="#4a5568"/><rect width="10" height="10" x="10" y="10" fill="#4a5568"/><rect width="10" height="10" x="10" y="0" fill="#2d3748"/><rect width="10" height="10" x="0" y="10" fill="#2d3748"/></svg>`;
    const dataUrl = `url("data:image/svg+xml;base64,${btoa(svg)}")`;
    return <div className="absolute inset-0 -z-10" style={{ backgroundImage: dataUrl, backgroundRepeat: 'repeat' }} />;
};

const ImagePanel: React.FC<{ title: string; src: string | null; children?: React.ReactNode; showPlaceholder?: boolean }> = ({ title, src, children, showPlaceholder = false }) => (
  <div className="flex-1 flex flex-col items-center bg-gray-900/50 p-4 rounded-lg border border-gray-700">
    <h3 className="text-lg font-bold text-gray-300 mb-3">{title}</h3>
    <div className="w-full aspect-square rounded-md overflow-hidden flex items-center justify-center relative">
      {src ? (
        <img src={src} alt={title} className="max-w-full max-h-full object-contain z-10" />
      ) : (
        showPlaceholder && <div className="text-gray-500">Result will appear here</div>
      )}
      {children}
    </div>
  </div>
);


const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalSrc, processedSrc }) => {
  return (
    <div className="flex flex-col sm:flex-row gap-6">
      <ImagePanel title="Original" src={originalSrc} />
      <ImagePanel title="Result" src={processedSrc} showPlaceholder={true}>
        <CheckerboardBackground />
      </ImagePanel>
    </div>
  );
};

export default ResultDisplay;
