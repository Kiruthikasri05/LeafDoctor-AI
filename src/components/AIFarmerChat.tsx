import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Mic, Volume2, VolumeX, Loader2, Sparkles, Minus } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { chatWithFarmer } from '../lib/gemini';

interface Message {
  role: 'user' | 'model';
  text: string;
}

export default function AIFarmerChat() {
  const { t, i18n } = useTranslation();
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isChatMinimized, setIsChatMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatPanelRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    if (messages.length === 0 && isChatOpen) {
        setMessages([{
            role: 'model',
            text: t('chatbot.welcome')
        }]);
    }
  }, [isChatOpen, t]);

  const handleSend = async (text: string = inputValue) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await chatWithFarmer(text, history, i18n.language);
      const modelMessage: Message = { role: 'model', text: response };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error("Chat Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = i18n.language === 'en' ? 'en-US' : `${i18n.language}-IN`;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputValue(transcript);
      handleSend(transcript);
    };

    recognition.start();
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = i18n.language === 'en' ? 'en-US' : `${i18n.language}-IN`;
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const suggestions = [
    t('chatbot.suggestions.disease'),
    t('chatbot.suggestions.fertilizer'),
    t('chatbot.suggestions.pest'),
    t('chatbot.suggestions.watering'),
    t('chatbot.suggestions.soil'),
  ];

  return (
    <>
      {!isChatOpen && (
        <button
          className="chatbot-floating-btn"
          onClick={() => setIsChatOpen(true)}
        >
          🌱
        </button>
      )}

      {/* Chat Panel */}
      <AnimatePresence>
        {isChatOpen && (
          <div className="fixed inset-0 z-[70] flex items-end justify-end p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              className="pointer-events-auto chatbot-container"
              ref={chatPanelRef}
            >
              <div className="chatbot-header">
                <div className="chatbot-header-left">
                  🌱 {t('chatbot.title')}
                </div>

                <div className="chatbot-header-right">
                  <button className="chatbot-minimize-btn" onClick={() => setIsChatOpen(false)} title="Minimize">—</button>
                  <button className="chatbot-close-btn" onClick={() => setIsChatOpen(false)} title="Close">✕</button>
                </div>
              </div>

              <div className="chatbot-body">
                <div className="chatbot-messages bg-natural-bg/30 flex flex-col">
                  <div className="flex-1 overflow-y-auto p-3 space-y-4">
                    {messages.map((msg, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[90%] p-3 rounded-2xl text-xs font-medium leading-relaxed shadow-sm ${
                          msg.role === 'user' 
                            ? 'bg-natural-primary text-white rounded-br-none' 
                            : 'bg-white text-natural-dark rounded-bl-none'
                        }`}>
                          <div className="whitespace-pre-line">{msg.text}</div>
                          {msg.role === 'model' && (
                            <button 
                              onClick={() => speakText(msg.text)}
                              className={`mt-1.5 p-1 rounded-lg transition-colors ${
                                isSpeaking ? 'bg-natural-primary/10 text-natural-primary' : 'text-natural-light hover:text-natural-primary'
                              }`}
                            >
                              {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                            </button>
                          )}
                        </div>
                      </motion.div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-2">
                          <div className="flex gap-1">
                            <div className="w-1 h-1 bg-natural-primary rounded-full animate-bounce" />
                            <div className="w-1 h-1 bg-natural-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                            <div className="w-1 h-1 bg-natural-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                          </div>
                          <span className="text-[10px] text-natural-light italic">...</span>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </div>

                <div className="chatbot-suggestions px-3 py-1.5 flex gap-2 overflow-x-auto no-scrollbar bg-white border-t border-gray-50">
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(s)}
                      className="whitespace-nowrap px-3 py-1 bg-natural-bg text-natural-primary rounded-full text-[10px] font-bold hover:bg-natural-primary hover:text-white transition-all border border-natural-primary/10 shadow-sm"
                    >
                      {s}
                    </button>
                  ))}
                </div>

                <div className="chatbot-input p-3">
                  <div className="flex items-center gap-2 bg-natural-bg/50 rounded-xl p-1 focus-within:bg-white focus-within:ring-2 focus-within:ring-natural-primary/20 transition-all">
                    <button 
                      onClick={startListening}
                      className={`p-2 rounded-lg transition-all ${
                        isListening ? 'bg-red-500 text-white animate-pulse' : 'text-natural-light hover:text-natural-primary'
                      }`}
                    >
                      <Mic className="w-4 h-4" />
                    </button>
                    <input
                      type="text"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                      placeholder={t('chatbot.placeholder')}
                      className="flex-1 bg-transparent border-none focus:ring-0 text-xs font-medium px-1 py-2"
                    />
                    <button
                      onClick={() => handleSend()}
                      disabled={!inputValue.trim() || isLoading}
                      className={`p-2 rounded-lg transition-all ${
                        inputValue.trim() && !isLoading 
                          ? 'bg-natural-primary text-white shadow-md' 
                          : 'bg-gray-100 text-gray-400'
                      }`}
                    >
                      {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
