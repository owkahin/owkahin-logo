import React, { useState } from 'react';
import { Header } from './components/Header';
import { Controls } from './components/Controls';
import { LogoGrid } from './components/LogoGrid';
import { LogoSettings, LogoStyle, ColorPalette, LogoConcept, GeneratedImage } from './types';
import { generateLogo } from './services/gemini';
import { v4 as uuidv4 } from 'uuid'; // You would normally use uuid, but I'll implement a simple one since I cannot install packages.

// Simple ID generator utility
const generateId = () => Math.random().toString(36).substr(2, 9);

const App: React.FC = () => {
  const [settings, setSettings] = useState<LogoSettings>({
    brandName: 'Owkahin',
    tagline: 'Real Estate',
    style: LogoStyle.LUXURY,
    colorPalette: ColorPalette.NAVY_GOLD,
    concept: LogoConcept.BUILDING,
    background: 'white',
  });

  const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const imageData = await generateLogo(settings);
      
      if (imageData) {
        const newImage: GeneratedImage = {
          id: generateId(),
          url: imageData,
          prompt: `Logo for ${settings.brandName}, ${settings.style}, ${settings.concept}`,
          timestamp: Date.now(),
        };
        // Add new image to the top of the list
        setGeneratedImages(prev => [newImage, ...prev]);
      } else {
        setError('Failed to generate image. Please try again.');
      }
    } catch (err) {
      setError('An error occurred during generation. Check your API Key configuration.');
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = (id: string) => {
    setGeneratedImages(prev => prev.filter(img => img.id !== id));
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden font-sans text-slate-900">
      <Header />
      
      <main className="flex flex-1 overflow-hidden relative">
        {/* Sidebar Controls */}
        <div className="hidden md:block h-full shadow-xl z-10">
          <Controls 
            settings={settings} 
            onSettingsChange={setSettings} 
            onGenerate={handleGenerate}
            isGenerating={isGenerating}
          />
        </div>

        {/* Mobile Toggle would go here (omitted for brevity, relying on responsive design in grid) */}

        {/* Main Canvas Area */}
        <div className="flex-1 h-full overflow-y-auto relative scroll-smooth">
          {/* Error Banner */}
          {error && (
            <div className="absolute top-4 left-4 right-4 z-50 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center justify-between shadow-sm animate-fade-in-down">
              <span>{error}</span>
              <button onClick={() => setError(null)} className="text-red-500 hover:text-red-700">&times;</button>
            </div>
          )}

          {/* Canvas Background Grid Pattern */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]" 
               style={{
                 backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)',
                 backgroundSize: '24px 24px'
               }}>
          </div>

          <div className="container mx-auto max-w-7xl h-full relative z-0">
            {/* If on mobile, show controls at top of flow or in a drawer. 
                For this layout, we render controls here on mobile only */}
            <div className="md:hidden">
              <Controls 
                settings={settings} 
                onSettingsChange={setSettings} 
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
              />
            </div>
            
            <LogoGrid images={generatedImages} onDelete={handleDelete} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
