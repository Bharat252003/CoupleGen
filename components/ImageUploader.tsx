import React, { useState, useRef, useEffect, DragEvent, ChangeEvent } from 'react';

interface ImageUploaderProps {
  label: string;
  gender: 'male' | 'female';
  onFileChange: (file: File | null) => void;
  onReset: () => void;
}

const MaleIcon: React.FC = () => (
   <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-500 mb-2 " shape-rendering="geometricPrecision" text-rendering="geometricPrecision" image-rendering="optimizeQuality" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 512 500.458" width="50" height="50"><path d="M187.095 304.534c-7.873-8.107-17.767-21.504-19.131-36.46l-1.513.029c-3.485-.047-6.854-.847-10.006-2.645-5.042-2.873-8.592-7.795-10.989-13.352-5.073-11.655-9.096-42.333 3.675-51.102l-2.391-1.59-.269-3.395c-.492-6.174-.617-13.644-.743-21.486-.46-28.843-1.045-63.782-24.233-70.789l-9.95-3.009 6.55-8.111c18.744-23.145 38.319-43.397 58.061-58.941 22.335-17.581 45.033-29.285 67.245-32.67 22.832-3.461 44.958 1.782 65.393 18.299 6.03 4.878 11.888 10.733 17.536 17.599 21.805 2.112 39.623 13.853 52.355 30.608 7.596 10.008 13.359 21.838 17.034 34.411 3.662 12.53 5.256 25.861 4.579 38.987-1.236 23.512-9.833 46.474-27.162 63.218 3.047.112 5.923.813 8.461 2.17 9.665 5.178 9.979 16.404 7.436 25.829-2.509 7.873-5.701 17.008-8.715 24.677-3.651 10.364-9.002 12.296-19.337 11.18-.337 16.435-11.73 30.04-21.566 39.16-3.704 3.434-7.954 6.495-12.617 9.188C363.564 396.773 512 324.404 512 493.877c0 3.625-2.959 6.581-6.592 6.581H6.592c-3.636 0-6.592-2.956-6.592-6.581 0-179.418 172.327-76.379 201.907-177.944-5.601-3.267-10.607-7.068-14.812-11.399z"fill="currentColor"/></svg>
);

const FemaleIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-500 mb-2 " shape-rendering="geometricPrecision" text-rendering="geometricPrecision" image-rendering="optimizeQuality" fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 512 501.451" width="50" height="50"><path d="M90.396 260.923c38.16-40.465 18.438-130.599 36.706-183.524 25.655-74.227 120.495-99.594 173.333-56.158 41.432-4.412 83.182 16.956 92.184 80.835 7.36 52.248 2.867 123.098 28.979 163.408-27.902 26.737-71.407 29.008-107.856 30.963l1.118 8.425c1.82 13.68 1.801 16.655 12.249 28.273C376.651 388.21 512 338.219 512 494.87c0 3.625-2.959 6.581-6.592 6.581H6.592c-3.636 0-6.592-2.956-6.592-6.581 0-168.597 143.337-87.788 185.168-161.699 6.943-12.261 6.676-15.628 6.075-28.89l-.327-7.199c-39.105-1.85-73.255-3.68-100.52-36.159z" fill="currentColor"/></svg>
);

export const ImageUploader: React.FC<ImageUploaderProps> = ({ label, gender, onFileChange, onReset }) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => {
      // Clean up the object URL on unmount
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleFileChange = (file: File | null) => {
    if (preview) {
        URL.revokeObjectURL(preview);
    }
    if (file && file.type.startsWith('image/')) {
      const objectUrl = URL.createObjectURL(file);
      setPreview(objectUrl);
      onFileChange(file);
    } else {
      setPreview(null);
      onFileChange(null);
    }
  };
  
  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    handleFileChange(file);
  };
  
  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(false);
    const file = event.dataTransfer.files?.[0] || null;
    handleFileChange(file);
  };
  
  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(true);
  };
  
  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragOver(false);
  };

  const handleRemoveImage = () => {
    if (fileInputRef.current) {
        fileInputRef.current.value = "";
    }
    handleFileChange(null);
  }

  // Effect to reset the component state when the global reset is triggered
  useEffect(() => {
    const checkReset = () => {
      if (!fileInputRef.current?.files?.length) {
         setPreview(null);
      }
    };
    checkReset();
  }, [onReset]);


  return (
    <div className="w-full flex flex-col items-center">
      <h3 className="text-xl font-semibold text-gray-300 mb-4">{label}</h3>
      <div
        className={`relative w-full aspect-square max-w-sm border-4 border-dashed rounded-2xl flex items-center justify-center transition-all duration-300 ${isDragOver ? 'border-purple-500 bg-gray-800' : 'border-gray-700 bg-gray-800/50'}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleInputChange}
          accept="image/png, image/jpeg, image/webp"
          className="hidden"
        />
        {preview ? (
          <>
            <img src={preview} alt="Preview" className="w-full h-full object-cover rounded-xl" />
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveImage();
              }}
              className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-2 hover:bg-black/80 transition-colors"
              aria-label="Remove image"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </>
        ) : (
          <div className="text-center cursor-pointer p-4 flex flex-col items-center">
            {gender === 'male' ? <MaleIcon /> : <FemaleIcon />}
            <p className="text-gray-400">Drag & drop or click to upload</p>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG, or WEBP</p>
          </div>
        )}
      </div>
    </div>
  );
};