import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 border-4 border-[#3c52b8] border-dashed rounded-full animate-spin"></div>
      <p className="text-lg text-[#3c52b8]">Analyzing image and finding products...</p>
    </div>
  );
};

export default Loader;