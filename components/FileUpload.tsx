
import React, { useRef } from 'react';
import ImageIcon from './icons/ImageIcon';

interface FileUploadProps {
  onFileChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  fileName?: string;
  accept: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileChange, fileName, accept }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div
      onClick={handleClick}
      className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center cursor-pointer hover:border-indigo-500 hover:bg-gray-700/50 transition-all duration-300"
    >
      <input
        type="file"
        ref={inputRef}
        onChange={onFileChange}
        className="hidden"
        accept={accept}
      />
      <div className="flex flex-col items-center text-gray-400">
        <ImageIcon className="w-12 h-12 mb-4 text-gray-500" />
        {fileName ? (
          <>
            <p className="font-semibold text-gray-300">Selected file:</p>
            <p className="text-indigo-400">{fileName}</p>
          </>
        ) : (
          <>
            <p className="font-semibold text-gray-300">Click to upload an image</p>
            <p className="text-sm">PNG, JPG, WEBP, etc.</p>
          </>
        )}
      </div>
    </div>
  );
};

export default FileUpload;
