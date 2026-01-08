
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ChatMessage, LeadCategory } from '../types';

const AIChatAgent: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const systemInstruction = `
    Eres el AI Setter de 'Dental Solutions' en Cartagena. Tu objetivo es agendar citas premium.
    Usa el color azul celeste vibrante (#2ac2eb) como identidad visual.
    Tono: Profesional, moderno y directo. 
    Usa mensajes cortos. Pide siempre nombre y WhatsApp.
  `;

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: inputValue, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: messages.concat(userMsg).map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        config: {
          systemInstruction,
          temperature: 0.1,
        },
      });

      const aiText = response.text || "Disculpe, ¿podría repetir eso?";
      setMessages(prev => [...prev, { role: 'model', text: aiText, timestamp: Date.now() }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Lo sentimos, estamos atendiendo a muchos pacientes. ¿Gusta que le contactemos directamente?", timestamp: Date.now() }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-[100] w-16 h-16 bg-[#2ac2eb] text-white rounded-full flex items-center justify-center shadow-2xl border border-white/20 transition-transform hover:scale-110"
      >
        <div className="relative">
           <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"></path></svg>
           {!isOpen && <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#a3b18a] rounded-full animate-ping"></span>}
        </div>
      </button>

      {isOpen && (
        <div className="fixed bottom-24 left-6 z-[100] w-[350px] md:w-[380px] h-[480px] glass-panel shadow-2xl flex flex-col overflow-hidden animate-fade-in border border-[#2ac2eb]/20">
          <div className="bg-[#2ac2eb] p-5 flex justify-between items-center text-white">
            <div>
              <h4 className="text-xs font-bold tracking-[0.3em] uppercase">CONCIERGE DIGITAL</h4>
              <p className="text-[9px] opacity-70 tracking-widest uppercase">Dental Solutions IA</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="opacity-70 hover:opacity-100 transition-opacity">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 bg-white/40">
            {messages.length === 0 && (
              <div className="text-center py-10">
                <p className="text-[#2ac2eb]/60 text-[10px] tracking-widest uppercase mb-4">¿Cómo podemos ayudarle hoy?</p>
                <div className="flex flex-col gap-2">
                  <button onClick={() => setInputValue('Deseo una valoración estética')} className="text-[10px] border border-[#2ac2eb]/30 py-2 px-4 hover:bg-[#2ac2eb] hover:text-white transition-all uppercase tracking-widest">Estética Dental</button>
                  <button onClick={() => setInputValue('Agendar cita de limpieza')} className="text-[10px] border border-[#2ac2eb]/30 py-2 px-4 hover:bg-[#2ac2eb] hover:text-white transition-all uppercase tracking-widest">Limpieza Profunda</button>
                </div>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 text-xs tracking-wide leading-relaxed ${m.role === 'user' ? 'bg-[#2ac2eb] text-white rounded-l-lg rounded-tr-lg' : 'bg-white border border-[#2ac2eb]/10 text-[#2ac2eb] rounded-r-lg rounded-tl-lg shadow-sm'}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#2ac2eb]/10 p-3 rounded-r-lg rounded-tl-lg">
                  <span className="flex gap-1">
                    <span className="w-1 h-1 bg-[#2ac2eb] rounded-full animate-bounce"></span>
                    <span className="w-1 h-1 bg-[#2ac2eb] rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1 h-1 bg-[#2ac2eb] rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-[#2ac2eb]/10">
            <div className="flex gap-2">
              <input 
                type="text" 
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Escriba aquí..."
                className="flex-1 bg-transparent border-b border-[#2ac2eb]/10 focus:border-[#2ac2eb] py-2 outline-none text-xs text-[#1a1a1a]"
              />
              <button onClick={handleSendMessage} className="text-[#2ac2eb] hover:opacity-70 transition-opacity">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatAgent;
