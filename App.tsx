import React, { useState, useEffect } from 'react';
import { SLIDES } from './constants';
import { SlideRenderer } from './components/SlideRenderer';
import { GameGuide } from './components/GameGuide';

const App: React.FC = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const totalSlides = SLIDES.length;

  const nextSlide = () => {
    setCurrentSlideIndex((prev) => {
      // Logic: If on Page 2 (index 1), skip Page 3 (index 2) and go to Page 4 (index 3)
      if (prev === 1) {
        return 3;
      }
      return Math.min(prev + 1, totalSlides - 1);
    });
  };

  const prevSlide = () => {
    setCurrentSlideIndex((prev) => {
      // Logic: If on Page 4 (index 3), skip Page 3 (index 2) and go to Page 2 (index 1)
      if (prev === 3) {
        return 1;
      }
      return Math.max(prev - 1, 0);
    });
  };

  // Handle Easter Egg interactions
  const handleInteraction = (action: string) => {
    // If on Page 2 (index 1) and avatar is clicked, go to Page 3 (index 2)
    if (currentSlideIndex === 1 && action === 'avatar-click') {
      setCurrentSlideIndex(2);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const currentSlide = SLIDES[currentSlideIndex];
  
  // Prepare context string for Gemini
  const contextString = `${currentSlide.title} - ${currentSlide.subtitle || ''}. Content: ${currentSlide.text.join(' ')}`;

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 md:p-8 font-sans selection:bg-wood-light selection:text-wood-darker">
      
      {/* Main PPT Container */}
      <div className="relative w-full max-w-6xl h-[85vh] bg-wood-light border-[8px] border-wood-darker shadow-[12px_12px_0_0_rgba(0,0,0,0.5)] flex flex-col rounded-sm">
        
        {/* Header Bar (Menu) */}
        <div className="h-12 bg-wood border-b-4 border-wood-darker flex items-center px-4 justify-between">
            <div className="flex items-center gap-4">
                <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-wood-darker shadow-pixel-sm"></div>
                <div className="w-4 h-4 rounded-full bg-yellow-400 border-2 border-wood-darker shadow-pixel-sm"></div>
                <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-wood-darker shadow-pixel-sm"></div>
                <span className="font-pixel text-xs md:text-sm text-wood-darker ml-4 hidden md:inline">
                    EARTH ONLINE.exe
                </span>
            </div>
            
            {/* XP Bar Progress */}
            <div className="flex items-center gap-2">
                <span className="font-pixel text-[10px] text-wood-darker">XP</span>
                <div className="w-32 md:w-48 h-4 bg-black/30 border-2 border-wood-darker relative">
                    <div 
                        className="h-full bg-green-500 transition-all duration-500 ease-out"
                        style={{ width: `${((currentSlideIndex + 1) / totalSlides) * 100}%` }}
                    ></div>
                </div>
                <span className="font-pixel text-[10px] text-wood-darker">
                    {currentSlideIndex + 1}/{totalSlides}
                </span>
            </div>
        </div>

        {/* Slide Content Area */}
        <div className="flex-1 overflow-hidden relative bg-paper/50 p-4 md:p-8 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]">
            <SlideRenderer slide={currentSlide} onInteract={handleInteraction} />
        </div>

        {/* Footer Navigation */}
        <div className="h-16 bg-wood border-t-4 border-wood-darker flex items-center justify-between px-6">
            <button 
                onClick={prevSlide}
                disabled={currentSlideIndex === 0}
                className={`px-6 py-2 bg-wood-dark text-paper font-pixel text-xs border-2 border-wood-darker shadow-pixel active:translate-y-1 active:shadow-none transition-all ${currentSlideIndex === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-wood-darker'}`}
            >
                {'< PREV'}
            </button>
            
            <div className="hidden md:flex flex-col items-center">
                <span className="font-retro text-xl text-wood-darker">
                   {new Date().toLocaleDateString()} | Season: Fall | Weather: Clear
                </span>
            </div>

            <button 
                onClick={nextSlide}
                disabled={currentSlideIndex === totalSlides - 1}
                className={`px-6 py-2 bg-wood-dark text-paper font-pixel text-xs border-2 border-wood-darker shadow-pixel active:translate-y-1 active:shadow-none transition-all ${currentSlideIndex === totalSlides - 1 ? 'opacity-50 cursor-not-allowed' : 'hover:bg-wood-darker'}`}
            >
                {'NEXT >'}
            </button>
        </div>

      </div>

      {/* Floating NPC Guide */}
      <GameGuide currentContext={contextString} />
    </div>
  );
};

export default App;