import React, { useState, useRef, useEffect } from 'react';
import { PixelCard } from './PixelCard';
import { getGameGuideResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

interface GameGuideProps {
  currentContext: string;
}

export const GameGuide: React.FC<GameGuideProps> = ({ currentContext }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Greetings, player! Need a walkthrough for this level?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userText = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setIsLoading(true);

    const responseText = await getGameGuideResponse(userText, currentContext);

    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <PixelCard variant="dialog" className="mb-4 w-80 h-96 flex flex-col !p-2">
          <div className="flex justify-between items-center border-b-2 border-white pb-2 mb-2 px-2">
            <span className="font-pixel text-xs text-yellow-300">Rokid (Guide)</span>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-red-400 hover:text-red-200 font-bold font-pixel"
            >
              [X]
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto mb-2 space-y-3 p-2 custom-scrollbar">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-2 text-sm font-retro text-lg leading-tight rounded ${
                  msg.role === 'user' ? 'bg-wood-dark text-white' : 'bg-blue-900 text-white'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && <div className="text-xs font-pixel text-yellow-300 animate-pulse">Thinking...</div>}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex gap-2 p-1">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask the guide..."
              className="flex-1 bg-blue-900 border-2 border-white px-2 py-1 font-retro text-white text-lg focus:outline-none focus:border-yellow-400"
            />
            <button
              onClick={handleSend}
              disabled={isLoading}
              className="bg-yellow-600 hover:bg-yellow-500 text-white font-pixel text-xs px-2 border-2 border-white active:translate-y-1"
            >
              SEND
            </button>
          </div>
        </PixelCard>
      )}

      {/* Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative"
        >
           <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black px-2 py-1 rounded text-xs font-pixel whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border-2 border-black">
             Click for Help
           </div>
           <div className="w-16 h-16 bg-blue-600 rounded-full border-4 border-white shadow-pixel flex items-center justify-center hover:scale-110 transition-transform cursor-pointer overflow-hidden">
              {/* Simple Pixel Face Avatar using CSS */}
              <div className="w-10 h-10 relative">
                  <div className="absolute top-2 left-1 w-2 h-2 bg-white shadow-[1.5rem_0_0_white]"></div> {/* Eyes */}
                  <div className="absolute bottom-2 left-2 w-6 h-1 bg-white"></div> {/* Mouth */}
              </div>
           </div>
        </button>
      )}
    </div>
  );
};