import React, { useState, useEffect, useRef } from 'react';
import { SlideContent } from '../types';
import { PixelCard } from './PixelCard';

interface SlideRendererProps {
  slide: SlideContent;
  onInteract?: (action: string) => void;
}

// Internal component for the RPG Status Menu Layout
const RpgMenuLayout: React.FC<{ slide: SlideContent }> = ({ slide }) => {
  const [activeTab, setActiveTab] = useState<0 | 1 | 2>(0);
  const { text, imageUrl } = slide;

  // Tabs configuration
  const tabs = [
    { id: 0, label: 'Server Info', icon: '🌐' },
    { id: 1, label: 'Guide', icon: '📜' },
    { id: 2, label: 'System', icon: '⚙️' },
  ];

  return (
    <div className="h-full w-full flex items-center justify-center p-2">
      {/* Main Menu Container */}
      <div className="w-full max-w-4xl bg-[#8b4513] border-4 border-[#4a2e15] rounded-lg shadow-pixel p-1 md:p-2 flex flex-col md:flex-row gap-4 h-[90%] md:h-[500px]">
        
        {/* Left Column: Character Stats */}
        <div className="w-full md:w-1/3 bg-[#6d3e1e] border-2 border-[#4a2e15] p-4 flex flex-col items-center gap-4 relative">
          
          {/* Status Badge & Title */}
          <div className="w-full flex flex-col items-center border-b-2 border-[#4a2e15] pb-2 mb-2">
             <div className="bg-yellow-400 text-[#4a2e15] text-[10px] font-pixel px-2 py-0.5 border border-[#4a2e15] transform -rotate-2 mb-2 self-start">
               STATUS
             </div>
             <h2 className="font-pixel text-yellow-100 text-center text-sm leading-tight drop-shadow-md">
               WHAT IS<br/><span className="text-yellow-300 text-lg">EARTH ONLINE</span>
             </h2>
          </div>
          
          {/* Avatar Frame */}
          <div className="mt-2 w-32 h-32 bg-[#d2b48c] border-4 border-[#4a2e15] shadow-inner flex items-center justify-center overflow-hidden">
             <img src={imageUrl} alt="Avatar" className="w-full h-full object-cover" />
          </div>
          
          <div className="text-center">
            <h3 className="font-pixel text-white text-sm mb-1">Player</h3>
            <div className="font-retro text-yellow-300 text-xl">Lvl. 2025</div>
          </div>

          {/* Bars */}
          <div className="w-full space-y-3 mt-2">
            <div>
              <div className="flex justify-between text-[10px] font-pixel text-white mb-1">
                <span>HP</span>
                <span>85/100</span>
              </div>
              <div className="w-full h-4 bg-black border-2 border-[#4a2e15] relative">
                <div className="h-full bg-red-500 w-[85%]"></div>
                <div className="absolute top-0 left-0 w-full h-1 bg-white/20"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] font-pixel text-white mb-1">
                <span>XP</span>
                <span>4.5B/Inf</span>
              </div>
              <div className="w-full h-4 bg-black border-2 border-[#4a2e15] relative">
                 <div className="h-full bg-green-500 w-[60%]"></div>
                 <div className="absolute top-0 left-0 w-full h-1 bg-white/20"></div>
              </div>
            </div>
          </div>

           {/* Gold Counter */}
           <div className="mt-auto w-full bg-[#4a2e15] p-2 border border-[#deb887] flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-yellow-400 border border-yellow-700 shadow-sm"></div>
              <span className="font-retro text-yellow-100 text-lg tracking-wider">G: Enough</span>
           </div>
        </div>

        {/* Right Column: Tabbed Content */}
        <div className="w-full md:w-2/3 flex flex-col">
          {/* Tabs */}
          <div className="flex pl-2 gap-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 0 | 1 | 2)}
                className={`px-3 py-2 font-pixel text-xs rounded-t-lg border-t-2 border-l-2 border-r-2 border-[#4a2e15] transition-all relative top-[2px] ${
                  activeTab === tab.id 
                    ? 'bg-[#f5e6d3] text-[#4a2e15] z-10' 
                    : 'bg-[#6d3e1e] text-[#b08d70] hover:bg-[#7a4a28]'
                }`}
              >
                <span className="mr-1">{tab.icon}</span> {tab.label}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="flex-1 bg-[#f5e6d3] border-4 border-[#4a2e15] p-6 shadow-inner relative z-0 overflow-y-auto custom-scrollbar">
             <div className="border-2 border-dashed border-[#b08d70] h-full p-4 rounded bg-[#fff8e1]/50">
                <h2 className="font-pixel text-[#8b4513] text-lg mb-4 border-b-2 border-[#deb887] pb-2">
                    {tabs[activeTab].label}
                </h2>
                <div className="font-retro text-2xl text-[#4a332a] whitespace-pre-line leading-relaxed">
                    {text[activeTab]}
                </div>
             </div>
          </div>
        </div>

      </div>
      
      {/* Floating prompt */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 font-pixel text-[10px] animate-pulse">
        [ESC] CLOSE MENU
      </div>
    </div>
  );
};

// Internal component for Rokid Buff Interaction Layout
const RokidBuffLayout: React.FC<{ slide: SlideContent }> = ({ slide }) => {
  const [isEquipped, setIsEquipped] = useState(false);
  const { title, text, imageUrl } = slide;

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 items-center p-2">
      {/* Left: Text Content */}
      <div className="w-full md:w-1/2 h-full overflow-y-auto custom-scrollbar pr-2">
        <PixelCard>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-4 h-4 bg-yellow-400 rounded-full border-2 border-black animate-pulse"></div>
            <h2 className="text-xl md:text-2xl font-pixel text-wood-darker underline decoration-wavy decoration-wood-light underline-offset-8">
              {title}
            </h2>
          </div>
          <div className="space-y-4 font-retro text-2xl text-wood-darker leading-relaxed text-justify">
            {text.map((paragraph, idx) => (
              <p key={idx} className="mb-2">{paragraph}</p>
            ))}
          </div>
        </PixelCard>
      </div>

      {/* Right: Interactive Buff Component */}
      <div className="w-full md:w-1/2 flex justify-center">
        <PixelCard variant="wood" className="w-full max-w-md p-4 bg-[#4a332a] !border-[#2a1a15] relative overflow-hidden">
          
          {/* Header: Difficulty Bar */}
          <div className="mb-6">
            <div className="flex justify-between font-pixel text-[10px] text-[#deb887] mb-1">
              <span>EASY</span>
              <span>LIFE DIFFICULTY</span>
              <span>HARD</span>
            </div>
            <div className="w-full h-6 bg-black border-2 border-[#2a1a15] rounded-full relative overflow-hidden shadow-inner">
               <div className="absolute inset-0 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 opacity-80"></div>
               {/* Slider Indicator */}
               <div 
                 className="absolute top-0 bottom-0 w-2 bg-white border-x-2 border-black transition-all duration-1000 ease-out z-10 shadow-[0_0_10px_white]"
                 style={{ left: isEquipped ? '10%' : '90%' }}
               ></div>
            </div>
          </div>

          {/* Central Area: Avatar & Status */}
          <div className="relative h-64 flex items-center justify-center mb-6">
             
             {/* Glow Effect */}
             <div className={`absolute inset-0 bg-yellow-400 blur-3xl rounded-full transition-opacity duration-1000 ${isEquipped ? 'opacity-30' : 'opacity-0'}`}></div>

             {/* Avatar */}
             <div className="relative z-10 transition-transform duration-500">
                <div className={`w-32 h-32 md:w-40 md:h-40 bg-[#ffdfbf] border-4 border-[#2a1a15] overflow-hidden rounded shadow-pixel relative transition-all duration-500 ${isEquipped ? 'scale-105 shadow-[0_0_20px_gold]' : ''}`}>
                    <img src={imageUrl} alt="Player" className="w-full h-full object-cover pixelated" />
                    
                    {/* AR Glasses Overlay */}
                    <div className={`absolute top-[35%] left-1/2 -translate-x-1/2 w-[80%] h-[20%] bg-black/60 border-2 border-cyan-400 transition-all duration-500 ${isEquipped ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}>
                        <div className="w-full h-full bg-cyan-400/20 animate-pulse"></div>
                    </div>
                </div>
             </div>

             {/* Debuffs (Left Side) - Visible when NOT equipped */}
             <div className={`absolute left-0 top-0 bottom-0 w-1/3 flex flex-col justify-center gap-4 transition-all duration-500 ${isEquipped ? 'opacity-0 -translate-x-8 pointer-events-none' : 'opacity-100'}`}>
                <div className="bg-red-900/90 text-red-100 px-2 py-1 border-2 border-red-950 font-pixel text-[10px] shadow-pixel animate-[bounce_2s_infinite]">
                   😵‍💫 迷茫 Lost
                </div>
                <div className="bg-red-900/90 text-red-100 px-2 py-1 border-2 border-red-950 font-pixel text-[10px] shadow-pixel animate-[bounce_2.5s_infinite]">
                   😰 焦虑 Anxiety
                </div>
                <div className="bg-red-900/90 text-red-100 px-2 py-1 border-2 border-red-950 font-pixel text-[10px] shadow-pixel animate-[bounce_3s_infinite]">
                   📢 噪音 Noise
                </div>
             </div>

             {/* Buffs (Right Side) - Visible when EQUIPPED */}
             <div className={`absolute right-0 top-0 bottom-0 w-1/3 flex flex-col justify-center gap-4 items-end transition-all duration-500 ${isEquipped ? 'opacity-100' : 'opacity-0 translate-x-8 pointer-events-none'}`}>
                <div className="bg-green-800/90 text-green-100 px-2 py-1 border-2 border-green-950 font-pixel text-[10px] shadow-pixel animate-[pulse_2s_infinite]">
                   🗺️ 导航 Guided
                </div>
                <div className="bg-green-800/90 text-green-100 px-2 py-1 border-2 border-green-950 font-pixel text-[10px] shadow-pixel animate-[pulse_2.5s_infinite]">
                   🌊 心流 Flow
                </div>
                <div className="bg-green-800/90 text-green-100 px-2 py-1 border-2 border-green-950 font-pixel text-[10px] shadow-pixel animate-[pulse_3s_infinite]">
                   🎧 专注 Focus
                </div>
             </div>

          </div>

          {/* Action Button */}
          <div className="text-center">
             <button
                onClick={() => setIsEquipped(!isEquipped)}
                className={`w-full py-4 font-pixel text-sm md:text-base border-4 shadow-pixel transition-all active:translate-y-1 active:shadow-none ${
                    isEquipped 
                    ? 'bg-gray-600 border-gray-800 text-gray-300'
                    : 'bg-blue-600 border-blue-900 text-white hover:bg-blue-500 hover:scale-[1.02]'
                }`}
             >
                {isEquipped ? '✅ ROKID EQUIPPED' : '⚡ EQUIP ROKID'}
             </button>
             <div className="mt-2 text-[#deb887] font-retro text-lg">
                {isEquipped ? 'Buffs Active: +100 Clarity' : 'Status: Unassisted'}
             </div>
          </div>

        </PixelCard>
      </div>
    </div>
  );
};

// Internal component for Video Slide Layout
const VideoSlideLayout: React.FC<{ slide: SlideContent }> = ({ slide }) => {
  const { title, text, videoUrl } = slide;

  return (
    <div className="h-full w-full bg-black border-4 border-[#333] p-4 flex flex-col md:flex-row gap-6 relative overflow-hidden font-retro">
      {/* Matrix background effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(50, 255, 50, .3) 25%, rgba(50, 255, 50, .3) 26%, transparent 27%, transparent 74%, rgba(50, 255, 50, .3) 75%, rgba(50, 255, 50, .3) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(50, 255, 50, .3) 25%, rgba(50, 255, 50, .3) 26%, transparent 27%, transparent 74%, rgba(50, 255, 50, .3) 75%, rgba(50, 255, 50, .3) 76%, transparent 77%, transparent)', backgroundSize: '50px 50px' }}>
      </div>

      {/* Scanline */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(50,255,50,0.05)] to-transparent h-2 w-full animate-scanline pointer-events-none"></div>

      {/* Left: System Log (Text) */}
      <div className="w-full md:w-1/2 flex flex-col z-10">
        <div className="border-b-2 border-[#33ff00] pb-2 mb-4">
          <h2 className="text-[#33ff00] font-pixel text-xl md:text-2xl animate-pulse">
            {'>'} {title}
          </h2>
          <div className="text-[#33ff00] text-xs opacity-70 mt-1">
            SYSTEM_TIME: {new Date().toISOString()}
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar-terminal space-y-4 pr-2">
           {text.map((paragraph, idx) => (
             <div key={idx} className="flex gap-2 text-[#33ff00] text-xl leading-relaxed opacity-0 animate-fadeIn" style={{ animationDelay: `${idx * 0.5}s` }}>
               <span className="shrink-0 opacity-50">[{String(idx + 1).padStart(2, '0')}]</span>
               <p className="font-mono shadow-[0_0_5px_rgba(51,255,0,0.4)]">{paragraph}</p>
             </div>
           ))}
           <div className="text-[#33ff00] animate-pulse mt-4">_</div>
        </div>
      </div>

      {/* Right: CRT Video Container */}
      <div className="w-full md:w-1/2 flex flex-col justify-center z-10">
        <div className="relative aspect-video bg-[#051005] border-[6px] border-[#222] rounded-lg shadow-[0_0_20px_rgba(51,255,0,0.2)] overflow-hidden group">
          
          {/* CRT Screen Effects */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(0,0,0,0)_50%,rgba(0,0,0,0.6)_100%)] pointer-events-none z-20"></div>
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-20 bg-[length:100%_2px,3px_100%] pointer-events-none opacity-20"></div>

          {videoUrl ? (
            <video 
              src={videoUrl} 
              controls 
              className="w-full h-full object-cover filter contrast-125 brightness-90 sepia-[0.3] hue-rotate-[50deg]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#33ff00] font-pixel gap-4 p-4 text-center">
              <div className="text-4xl animate-pulse">⚠</div>
              <div className="text-sm md:text-base border-2 border-[#33ff00] p-2">
                SIGNAL INTERCEPTED<br/>
                WAITING FOR VISUAL FEED
              </div>
              <div className="text-[10px] opacity-60 font-mono mt-4 max-w-[200px]">
                ERROR 0x404: REALITY_LAYER_NOT_FOUND
                <br/>
                Initiating handshake...
              </div>
            </div>
          )}
        </div>
        
        <div className="mt-2 flex justify-between text-[#33ff00] text-[10px] font-pixel px-1 opacity-70">
           <span>MEM: 64MB OK</span>
           <span>CPU: 8MHZ</span>
        </div>
      </div>
    </div>
  );
};

// Internal component for Dual Vertical Images Layout (Page 9)
const DualVerticalImagesLayout: React.FC<{ slide: SlideContent }> = ({ slide }) => {
  const { title, subtitle, imageUrl, isImageVideo, secondImageUrl, isSecondImageVideo } = slide;
  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-6">
       <div className="text-center mb-2">
          <h2 className="text-2xl md:text-3xl font-pixel text-wood-darker">{title}</h2>
          <p className="font-retro text-xl text-wood-dark">{subtitle}</p>
       </div>
       
       <div className="flex flex-row gap-8 md:gap-16 items-center justify-center h-full max-h-[500px]">
          {/* Image 1 - Supports both image and video */}
          <div className="relative h-full aspect-[9/16] bg-black border-[6px] border-wood-darker rounded-xl shadow-pixel group">
             <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-wood-dark text-paper px-2 py-0.5 text-[10px] font-pixel border border-wood-darker shadow-sm whitespace-nowrap z-10">
                MEAL RECORD
             </div>
             <div className="w-full h-full overflow-hidden rounded-lg bg-gray-800 relative">
                {isImageVideo ? (
                  <video 
                    src={imageUrl} 
                    controls 
                    autoPlay
                    loop
                    muted
                    className="w-full h-full object-cover opacity-90"
                  />
                ) : (
                  <img src={imageUrl} alt="Demo 1" className="w-full h-full object-cover opacity-90" />
                )}
                {/* Scanline overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-4 w-full animate-scanline pointer-events-none"></div>
             </div>
          </div>

          {/* Image 2 - Supports both image and video */}
          <div className="relative h-full aspect-[9/16] bg-black border-[6px] border-wood-darker rounded-xl shadow-pixel group">
             <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-wood-dark text-paper px-2 py-0.5 text-[10px] font-pixel border border-wood-darker shadow-sm whitespace-nowrap z-10">
                XP ACCUMULATION
             </div>
             <div className="w-full h-full overflow-hidden rounded-lg bg-gray-800 relative">
                {isSecondImageVideo ? (
                  <video 
                    src={secondImageUrl} 
                    controls 
                    autoPlay
                    loop
                    muted
                    className="w-full h-full object-cover opacity-90"
                  />
                ) : (
                  <img src={secondImageUrl || imageUrl} alt="Demo 2" className="w-full h-full object-cover opacity-90" />
                )}
                {/* Scanline overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-4 w-full animate-scanline pointer-events-none" style={{ animationDelay: '1s' }}></div>
             </div>
          </div>
       </div>
    </div>
  );
};

// Internal component for Skill Tree Layout (Page 10)
const SkillTreeLayout: React.FC<{ slide: SlideContent }> = ({ slide }) => {
  // State: 'idle' (waiting) -> 'charging' (bar fills) -> 'unlocked' (tree shows)
  const [status, setStatus] = useState<'idle' | 'charging' | 'unlocked'>('idle');
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);
  const { title, subtitle, text } = slide;

  const handleBreakLimit = () => {
    if (status !== 'idle') return;
    setStatus('charging');
    // Simulate charging/level up delay
    setTimeout(() => {
        setStatus('unlocked');
    }, 1500);
  };

  // Node content mapping
  const nodes = [
    { id: 0, icon: '📘', color: 'blue', label: 'Wisdom', contentIndex: 0 },
    { id: 1, icon: '❤️', color: 'red', label: 'Social', contentIndex: 2 }, // Reality Skill Tree usually relates to social/actions
    { id: 2, icon: '👟', color: 'green', label: 'Action', contentIndex: 1 }, // Quest Library/Action
  ];

  // Colors map for Tailwind safe list
  const colors = {
    blue: { bg: 'bg-blue-100', border: 'border-blue-500', shadow: 'shadow-[0_0_20px_blue]', highlight: 'text-blue-700' },
    red: { bg: 'bg-red-100', border: 'border-red-500', shadow: 'shadow-[0_0_20px_red]', highlight: 'text-red-700' },
    green: { bg: 'bg-green-100', border: 'border-green-500', shadow: 'shadow-[0_0_20px_green]', highlight: 'text-green-700' },
  };

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 p-2">
      {/* Left: Narrative / Patch Notes */}
      <div className="w-full md:w-1/3 flex flex-col h-full z-10 pointer-events-none md:pointer-events-auto">
        <PixelCard className="h-full flex flex-col shadow-xl">
          <div className="border-b-4 border-wood-darker pb-4 mb-4">
             <h2 className="text-xl font-pixel text-wood-darker leading-normal mb-2">{title}</h2>
             <div className="text-sm font-retro text-wood-dark bg-wood-light/30 p-1 inline-block border border-wood-darker">
               {subtitle}
             </div>
          </div>
          
          <div className="flex-1 overflow-y-auto custom-scrollbar space-y-6 font-retro text-xl">
             {text.map((item, idx) => {
               const [header, content] = item.split(':');
               // Highlight logic: Hovered node matches, OR if no hover, just show normal list
               // We can also highlight everything once unlocked? No, let's stick to hover interaction.
               // Let's also auto-highlight based on status?
               
               // Determine color based on index roughly
               let highlightClass = 'text-wood-darker';
               let borderClass = 'border-transparent';
               let bgClass = '';
               
               if (hoveredNode !== null && nodes[hoveredNode].contentIndex === idx) {
                  const colorKey = nodes[hoveredNode].color as keyof typeof colors;
                  highlightClass = colors[colorKey].highlight;
                  borderClass = colors[colorKey].border;
                  bgClass = 'bg-gray-100/50';
               } else if (status === 'unlocked' && hoveredNode === null) {
                   // subtle hint
                   highlightClass = 'text-wood-darker';
               }

               return (
                 <div key={idx} className={`group transition-all duration-300 border-l-4 pl-2 ${borderClass} ${bgClass} rounded-r`}>
                    <div className={`font-bold mb-1 ${highlightClass} transition-colors`}>
                      {header}
                    </div>
                    <div className="text-wood-dark leading-relaxed text-base">
                      {content}
                    </div>
                 </div>
               );
             })}
          </div>
        </PixelCard>
      </div>

      {/* Right: Interactive Destiny Star Map */}
      <div className="w-full md:w-2/3 h-full relative bg-gray-900 border-4 border-gray-700 shadow-inner rounded-lg overflow-hidden flex flex-col">
        
        {/* Cosmic Background */}
        <div className="absolute inset-0 pointer-events-none select-none">
           <div className="absolute top-10 left-10 w-1 h-1 bg-white rounded-full animate-pulse"></div>
           <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-blue-200 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
           <div className="absolute bottom-1/4 left-1/3 w-2 h-2 bg-purple-300 rounded-full opacity-50 animate-pulse" style={{ animationDelay: '2s' }}></div>
           {/* Grid */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        {/* Level Up Flash Overlay */}
        <div className={`absolute inset-0 bg-white z-50 pointer-events-none transition-opacity duration-1000 ${status === 'unlocked' ? 'opacity-0' : 'opacity-0'}`} style={{ animation: status === 'unlocked' ? 'fadeOut 1s forwards' : 'none' }}></div>
        {status === 'unlocked' && (
            <div className="absolute top-10 left-1/2 -translate-x-1/2 z-40 text-4xl md:text-6xl font-pixel text-yellow-300 drop-shadow-[0_0_10px_rgba(0,0,0,1)] animate-bounce pointer-events-none" style={{ animationDuration: '2s', animationIterationCount: 1 }}>
                LEVEL UP!
            </div>
        )}

        {/* Skill Tree SVG Canvas Area */}
        <div className="flex-1 relative w-full h-full flex items-center justify-center overflow-hidden">
             
             {/* Aspect Ratio Container to ensure alignment */}
             <div className="relative w-full max-w-lg aspect-[4/3] pointer-events-auto">
                {/* SVG Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet">
                   {/* Center to Top Left (Blue) */}
                   <line x1="200" y1="150" x2="100" y2="80" 
                         className={`stroke-[4px] transition-all duration-1000 delay-300 ${status === 'unlocked' ? 'stroke-blue-500' : 'stroke-gray-700 opacity-20'}`} />
                   {/* Center to Top Right (Red) */}
                   <line x1="200" y1="150" x2="300" y2="80" 
                         className={`stroke-[4px] transition-all duration-1000 delay-500 ${status === 'unlocked' ? 'stroke-red-500' : 'stroke-gray-700 opacity-20'}`} />
                   {/* Center to Bottom (Green) */}
                   <line x1="200" y1="150" x2="200" y2="240" 
                         className={`stroke-[4px] transition-all duration-1000 delay-700 ${status === 'unlocked' ? 'stroke-green-500' : 'stroke-gray-700 opacity-20'}`} />
                </svg>

                {/* Center Button / Node */}
                {/* Position: 50% 50% */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
                     {status === 'idle' ? (
                        <button 
                            onClick={handleBreakLimit}
                            className="w-24 h-24 rounded-full bg-red-600 border-4 border-red-900 text-white font-pixel text-[10px] animate-pulse shadow-[0_0_20px_red] hover:scale-110 active:scale-95 transition-transform flex flex-col items-center justify-center gap-1 cursor-pointer"
                        >
                            <span className="text-2xl">🔒</span>
                            <span>BREAK</span>
                            <span>LIMIT</span>
                        </button>
                     ) : (
                        <div className={`w-20 h-20 rounded-full border-4 flex items-center justify-center transition-all duration-500 ${status === 'unlocked' ? 'bg-yellow-100 border-yellow-400 shadow-[0_0_50px_gold]' : 'bg-gray-800 border-gray-600'}`}>
                            <span className="text-3xl">{status === 'unlocked' ? '🌟' : '⚡'}</span>
                        </div>
                     )}
                </div>

                {/* Branch Nodes */}
                {/* 
                    Positions matching SVG:
                    0 (TL): 100/400, 80/300 -> 25%, 26.6%
                    1 (TR): 300/400, 80/300 -> 75%, 26.6%
                    2 (B):  200/400, 240/300 -> 50%, 80%
                */}
                {nodes.map((node, i) => {
                    const colorKey = node.color as keyof typeof colors;
                    const style = colors[colorKey];
                    return (
                        <div 
                            key={node.id}
                            onMouseEnter={() => status === 'unlocked' && setHoveredNode(node.id)}
                            onMouseLeave={() => setHoveredNode(null)}
                            className={`absolute w-16 h-16 rounded-full border-4 flex items-center justify-center z-20 transition-all duration-500 cursor-pointer
                                ${i === 0 ? 'left-[25%] top-[26.6%]' : i === 1 ? 'left-[75%] top-[26.6%]' : 'left-[50%] top-[80%]'}
                                -translate-x-1/2 -translate-y-1/2
                                ${status === 'unlocked' 
                                    ? `${style.bg} ${style.border} hover:scale-125 hover:${style.shadow}` 
                                    : 'bg-gray-800 border-gray-600 opacity-0 scale-0'}`}
                            style={{ transitionDelay: `${status === 'unlocked' ? 500 + i * 200 : 0}ms` }}
                        >
                        <span className="text-2xl">{node.icon}</span>
                        </div>
                    );
                })}
             </div>
        </div>

        {/* Bottom Bar: XP Status */}
        <div className="h-20 bg-gray-800 border-t-4 border-gray-600 p-4 flex items-center justify-between gap-4 z-20">
            <div className="flex-1">
               <div className="flex justify-between text-xs font-pixel text-gray-400 mb-1">
                  <span>Current XP</span>
                  <span className={status === 'unlocked' ? 'text-yellow-400 animate-pulse' : ''}>{status === 'unlocked' ? '2000 / 2000 (MAX)' : status === 'charging' ? 'CHARGING...' : '1999 / 2000'}</span>
               </div>
               <div className="w-full h-4 bg-black rounded-full overflow-hidden border border-gray-600 relative">
                  {/* Charging Effect */}
                  <div className={`absolute top-0 bottom-0 bg-white/30 w-full animate-scanline ${status === 'charging' ? 'opacity-100' : 'opacity-0'}`}></div>
                  
                  <div className={`h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-[1500ms] ease-out ${status !== 'idle' ? 'w-full' : 'w-[99.5%]'}`}></div>
               </div>
            </div>
            
            <div className="font-pixel text-[10px] text-gray-500 w-24 text-center">
                {status === 'idle' ? 'WAITING FOR INPUT...' : status === 'charging' ? 'PROCESSING...' : 'SYSTEM READY'}
            </div>
        </div>

      </div>
    </div>
  );
};

// Internal component for AR Vision Layout (Page 11)
const ArVisionLayout: React.FC<{ slide: SlideContent }> = ({ slide }) => {
  const { title, subtitle, text, imageUrl } = slide;
  const [cursorPos, setCursorPos] = useState({ x: 50, y: 50 });
  const [hoveredHotspot, setHoveredHotspot] = useState<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCursorPos({ x, y });
  };

  const hotspots = [
    { id: 1, x: 20, y: 30, icon: '☕', label: 'Recommended', color: 'blue', desc: 'Cafe: 98% Match (Quiet)' },
    { id: 2, x: 70, y: 60, icon: '✨', label: 'Hidden Quest', color: 'yellow', desc: 'Smile at a stranger (+1 Social)' },
    { id: 3, x: 80, y: 30, icon: '📍', label: 'New Location', color: 'green', desc: 'Added to Map: Flower Shop' },
  ];

  return (
    <div 
      className="h-full w-full relative overflow-hidden bg-black cursor-none select-none"
      onMouseMove={handleMouseMove}
    >
      {/* Background Image */}
      <img src={imageUrl} alt="AR Vision" className="absolute inset-0 w-full h-full object-cover opacity-80" />
      
      {/* Vignette & Scanlines */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle,transparent_50%,rgba(0,0,0,0.8)_100%)] z-10"></div>
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10 bg-[length:100%_2px,3px_100%] opacity-20"></div>

      {/* HUD Overlay SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 opacity-80" xmlns="http://www.w3.org/2000/svg">
         {/* Brackets */}
         <path d="M 40 40 L 100 40 L 100 20" stroke="#00ffff" strokeWidth="2" fill="none" />
         <path d="M 40 40 L 40 100 L 20 100" stroke="#00ffff" strokeWidth="2" fill="none" />
         <path d="M calc(100% - 40px) 40 L calc(100% - 100px) 40 L calc(100% - 100px) 20" stroke="#00ffff" strokeWidth="2" fill="none" />
         <path d="M calc(100% - 40px) 40 L calc(100% - 40px) 100 L calc(100% - 20px) 100" stroke="#00ffff" strokeWidth="2" fill="none" />
         
         <path d="M 40 calc(100% - 40px) L 100 calc(100% - 40px) L 100 calc(100% - 20px)" stroke="#00ffff" strokeWidth="2" fill="none" />
         <path d="M 40 calc(100% - 40px) L 40 calc(100% - 100px) L 20 calc(100% - 100px)" stroke="#00ffff" strokeWidth="2" fill="none" />
         
         {/* Central Crosshair (follows mouse roughly or static center?) Let's make static center reference */}
         <circle cx="50%" cy="50%" r="20" stroke="#00ffff" strokeWidth="1" strokeDasharray="5,5" fill="none" opacity="0.5" />
      </svg>
      
      {/* Smart HUD Widgets */}
      <div className="absolute top-6 right-8 z-30 font-retro text-[#00ffff] text-xl text-right">
        <div>14:32 PM</div>
        <div className="text-sm opacity-70">Sunny 24°C</div>
      </div>
      <div className="absolute bottom-6 left-8 z-30 font-retro text-[#00ffff] flex items-center gap-2">
         <span className="text-2xl">↗</span> 
         <span className="text-lg">NAVIGATING...</span>
      </div>

      {/* Hotspots */}
      {hotspots.map((spot) => (
        <div 
           key={spot.id}
           className="absolute z-30 flex flex-col items-center group"
           style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
           onMouseEnter={() => setHoveredHotspot(spot.id)}
           onMouseLeave={() => setHoveredHotspot(null)}
        >
           {/* Icon / Marker */}
           <div className={`w-8 h-8 rounded-full border-2 bg-black/50 backdrop-blur-sm flex items-center justify-center text-lg animate-bounce cursor-pointer transition-colors duration-300
              ${hoveredHotspot === spot.id ? 'border-white bg-white/20' : `border-${spot.color}-400 text-${spot.color}-400`}`}
           >
              {spot.icon}
           </div>
           
           {/* Pop-up Card */}
           <div className={`mt-2 bg-black/80 border border-[#00ffff] p-2 rounded shadow-[0_0_15px_rgba(0,255,255,0.5)] transition-all duration-300 transform origin-top
              ${hoveredHotspot === spot.id ? 'scale-100 opacity-100 translate-y-0' : 'scale-0 opacity-0 -translate-y-4 pointer-events-none'}`}
           >
              <div className="font-pixel text-[10px] text-[#00ffff] mb-1 uppercase tracking-widest">{spot.label}</div>
              <div className="font-retro text-white whitespace-nowrap">{spot.desc}</div>
           </div>
        </div>
      ))}

      {/* Mouse Follower / Reticle */}
      <div 
         className="absolute w-12 h-12 border border-[#00ffff] rounded-full pointer-events-none z-40 transition-transform duration-75 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center mix-blend-screen"
         style={{ left: `${cursorPos.x}%`, top: `${cursorPos.y}%` }}
      >
         <div className="w-1 h-1 bg-[#00ffff] rounded-full"></div>
      </div>

      {/* Right Side Text Overlay (Glassmorphism) */}
      <div className="absolute top-1/2 right-4 -translate-y-1/2 w-80 bg-black/40 backdrop-blur-md border border-white/20 p-6 rounded-lg shadow-2xl z-30 text-white transform transition-all hover:bg-black/60">
          <h2 className="font-pixel text-xl mb-2 text-[#00ffff] border-b border-white/20 pb-2">{title}</h2>
          <div className="font-retro text-lg text-gray-300 mb-4">{subtitle}</div>
          <div className="space-y-4 font-retro text-base">
            {text.map((t, i) => (
                <div key={i} className="flex gap-2">
                    <span className="text-[#00ffff]">{'>'}</span>
                    <span className="leading-tight">{t}</span>
                </div>
            ))}
          </div>
      </div>

      {/* Slogan Reveal */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 text-center pointer-events-none">
         <div className="font-pixel text-white text-sm md:text-lg bg-black/50 px-4 py-2 rounded border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.8)] opacity-0 animate-fadeIn" style={{ animationDelay: '3s' }}>
            "在这片现实地图上，你可以成为怎样的人。"
         </div>
      </div>

    </div>
  );
};

export const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, onInteract }) => {
  const { title, subtitle, text, imageUrl, layout, imagePrompt } = slide;

  // Render RPG Menu Layout
  if (layout === 'rpg-menu') {
    return <RpgMenuLayout slide={slide} />;
  }
  
  // Render Rokid Buff Layout
  if (layout === 'rokid-buff') {
    return <RokidBuffLayout slide={slide} />;
  }

  // Render Video Slide Layout
  if (layout === 'video-slide') {
    return <VideoSlideLayout slide={slide} />;
  }
  
  // Render Dual Vertical Images Layout
  if (layout === 'dual-vertical-images') {
    return <DualVerticalImagesLayout slide={slide} />;
  }

  // Render Skill Tree Layout
  if (layout === 'skill-tree') {
    return <SkillTreeLayout slide={slide} />;
  }

  // Render AR Vision Layout
  if (layout === 'ar-vision') {
    return <ArVisionLayout slide={slide} />;
  }

  // Cover Layout
  if (layout === 'cover') {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center space-y-8 animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-pixel text-wood-darker drop-shadow-md leading-relaxed p-4">
          {title}
        </h1>
        <div className="relative group">
            <PixelCard variant="wood" className="p-2 rotate-1 transition-transform group-hover:rotate-0">
                <img src={imageUrl} alt={title} className="w-64 h-64 md:w-80 md:h-80 object-cover pixelated border-4 border-wood-dark" />
            </PixelCard>
        </div>
        <div className="bg-wood-dark text-paper px-6 py-4 rounded shadow-pixel border-2 border-wood-darker">
          <h2 className="text-xl md:text-2xl font-retro text-2xl tracking-wider">{subtitle}</h2>
        </div>
        <p className="font-pixel text-xs text-wood-darker animate-pulse mt-8">Press Next to Start Game</p>
      </div>
    );
  }

  // Profile Layout
  if (layout === 'profile') {
    return (
      <div className="h-full flex flex-col md:flex-row items-center gap-8 p-4">
        <div className="w-full md:w-1/3 flex flex-col items-center">
             <PixelCard variant="wood" className="p-2 w-full max-w-sm">
                <div 
                    className="aspect-square bg-gray-200 border-4 border-wood-dark overflow-hidden relative cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => onInteract && onInteract('avatar-click')}
                    title="Hidden path?"
                >
                    <img src={imageUrl} alt={imagePrompt} className="w-full h-full object-cover" />
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white p-2 font-pixel text-xs text-center">
                        LVL 99 RESEARCHER
                    </div>
                </div>
            </PixelCard>
        </div>
        
        <div className="w-full md:w-2/3 space-y-6">
            <PixelCard className="w-full">
                <h2 className="text-2xl font-pixel text-wood-darker mb-2">{text[0]}</h2>
                <div className="h-1 w-full bg-wood-dark mb-4 opacity-30"></div>
                <h3 className="text-xl font-retro text-3xl text-wood-dark mb-4">{subtitle}</h3>
                
                <div className="space-y-4 font-retro text-2xl text-wood-darker leading-relaxed">
                    {text.slice(1).map((paragraph, idx) => (
                        <p key={idx} className="flex gap-3">
                            <span className="text-green-600 font-pixel mt-2 text-sm">{'>'}</span> 
                            {paragraph}
                        </p>
                    ))}
                </div>
            </PixelCard>
            
            {/* Stats Decoration */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-wood-dark p-2 border-2 border-wood-darker shadow-pixel-sm">
                    <div className="text-paper font-pixel text-xs mb-1">INT (Intelligence)</div>
                    <div className="w-full h-3 bg-black/50 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-400 w-[95%]"></div>
                    </div>
                </div>
                <div className="bg-wood-dark p-2 border-2 border-wood-darker shadow-pixel-sm">
                    <div className="text-paper font-pixel text-xs mb-1">CRE (Creativity)</div>
                    <div className="w-full h-3 bg-black/50 rounded-full overflow-hidden">
                        <div className="h-full bg-green-400 w-[88%]"></div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    );
  }

  // Content Layouts (Left/Right)
  const isLeft = layout === 'content-left';
  
  return (
    <div className={`h-full flex flex-col ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} gap-6 items-center p-2`}>
        {/* Image Side */}
        <div className="w-full md:w-1/2 flex justify-center">
             <PixelCard variant="wood" className="rotate-1 max-w-md">
                 <div className="relative">
                    <img src={imageUrl} alt={imagePrompt} className="w-full h-auto border-4 border-wood-dark object-cover aspect-[4/3]" />
                    <div className="absolute -bottom-4 -right-4 bg-yellow-100 border-2 border-wood-darker px-3 py-1 font-retro text-xl shadow-pixel transform -rotate-2 text-wood-darker">
                        {isLeft ? 'Quest Item: Fries' : 'Map: Earth Online'}
                    </div>
                 </div>
            </PixelCard>
        </div>

        {/* Text Side */}
        <div className="w-full md:w-1/2 h-full overflow-y-auto custom-scrollbar pr-2">
            <PixelCard>
                <div className="flex items-center gap-2 mb-4">
                    <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-black animate-bounce"></div>
                    <h2 className="text-xl md:text-2xl font-pixel text-wood-darker underline decoration-wavy decoration-wood-light underline-offset-8">
                        {title}
                    </h2>
                </div>
                
                <div className="space-y-4 font-retro text-2xl text-wood-darker leading-relaxed text-justify">
                    {text.map((paragraph, idx) => (
                        <p key={idx} className="mb-2">
                            {paragraph}
                        </p>
                    ))}
                </div>
            </PixelCard>
        </div>
    </div>
  );
};