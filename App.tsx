
import React, { useState, useCallback } from 'react';
import { COLOR_OPTIONS } from './constants';
import { ColorOption } from './types';

// Helper component for the Scene Viewer to handle transitions
const SceneViewer: React.FC<{ selectedColor: ColorOption }> = ({ selectedColor }) => {
  return (
    <div className="relative w-full max-w-4xl mx-auto aspect-[4/3] sm:aspect-[16/9] overflow-hidden rounded-lg shadow-2xl bg-gray-100">
      {/* Use absolute positioning to layer images for smooth transitions */}
      {COLOR_OPTIONS.map((option) => (
        <div
          key={option.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            selectedColor.id === option.id ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={option.scenePath}
            alt={`${option.name} scene`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
};

// Helper component for the Color Swatches
interface SwatchProps {
  option: ColorOption;
  isSelected: boolean;
  onClick: (option: ColorOption) => void;
}

const ColorSwatch: React.FC<SwatchProps> = ({ option, isSelected, onClick }) => {
  return (
    <button
      onClick={() => onClick(option)}
      className="flex flex-col items-center gap-3 group focus:outline-none shrink-0"
    >
      <span className={`text-sm font-medium transition-colors ${isSelected ? 'text-blue-900' : 'text-gray-500 group-hover:text-gray-800'}`}>
        {option.name}
      </span>
      <div className={`relative p-1 rounded-full transition-all duration-300 ${isSelected ? 'ring-2 ring-blue-900 ring-offset-2' : 'hover:scale-105'}`}>
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden shadow-inner border border-gray-200">
          <img
            src={option.swatchPath}
            alt={option.name}
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </button>
  );
};

const App: React.FC = () => {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(COLOR_OPTIONS[0]);

  const handleColorSelect = useCallback((option: ColorOption) => {
    setSelectedColor(option);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-8 sm:py-12 bg-[#fdfdfd]">
      {/* Header Section */}
      <header className="max-w-4xl w-full text-left mb-8 sm:mb-12">
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-gray-900 mb-4">
          POLARIS <span className="font-light text-gray-700">Collection</span>
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl leading-relaxed mb-6">
          Feel the exotic wood texture of Polaris; each of its seven tones offer special degrees of warmth to your space.
        </p>
        <div className="flex flex-col gap-4">
          <button className="text-sm font-bold uppercase tracking-widest hover:underline text-left">
            Download flyer
          </button>
          <p className="text-sm font-bold uppercase tracking-widest text-gray-800">
            {COLOR_OPTIONS.length} COLOURS — NATURAL FEEL FINISH
          </p>
        </div>
      </header>

      {/* Main Scene Display */}
      <main className="w-full max-w-5xl mb-12">
        <SceneViewer selectedColor={selectedColor} />
      </main>

      {/* Footer / Color Picker Section */}
      <footer className="w-full max-w-5xl">
        <div className="overflow-x-auto no-scrollbar pb-6 px-4">
          <div className="flex justify-start sm:justify-center items-end gap-6 sm:gap-10 min-w-max mx-auto">
            {COLOR_OPTIONS.map((option) => (
              <ColorSwatch
                key={option.id}
                option={option}
                isSelected={selectedColor.id === option.id}
                onClick={handleColorSelect}
              />
            ))}
          </div>
        </div>
      </footer>

      {/* Optional Brand Detail */}
      <div className="mt-12 text-xs text-gray-400 uppercase tracking-widest">
        © 2024 Polaris Flooring Co. Premium Interior Solutions.
      </div>
    </div>
  );
};

export default App;
