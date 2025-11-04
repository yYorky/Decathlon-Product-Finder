import React, { useState, useRef, useCallback } from 'react';
import { UploadIcon } from './Icons';

interface ImageInputProps {
  onImageChange: (file: File) => void;
  imageUrl: string | null;
}

const ImageInput: React.FC<ImageInputProps> = ({ onImageChange, imageUrl }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageChange(e.target.files[0]);
    }
  };

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onImageChange(e.dataTransfer.files[0]);
    }
  }, [onImageChange]);

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className={`relative w-full p-6 border-2 border-dashed rounded-xl transition-all duration-300 ${isDragging ? 'border-[#3c52b8] bg-[#3c52b8]/10' : 'border-gray-300 bg-white hover:border-[#3c52b8]/50'}`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onClick={openFileDialog}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      {imageUrl ? (
        <div className="flex flex-col items-center text-center">
          <img src={imageUrl} alt="Preview" className="max-h-60 w-auto object-contain rounded-lg shadow-md" />
           <p className="mt-4 text-sm text-[#3c52b8]/70">Click or drop another image to replace</p>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center space-y-3 text-center cursor-pointer">
          <UploadIcon />
          <p className="text-lg font-semibold text-[#3c52b8]">Click to upload, drag & drop, or paste an image</p>
          <p className="text-sm text-[#3c52b8]/70">PNG, JPG, or WEBP</p>
        </div>
      )}
    </div>
  );
};

export default ImageInput;