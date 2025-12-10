import React, { useState, useRef, useEffect } from 'react';
import { chatWithTeacher } from '../services/geminiService';
import { ChatMessage } from '../types';
import Button from './Button';
import { Send, User, Bot, Loader2 } from 'lucide-react';

const SmartTeacher: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hi! I'm Teacher Sparkle. What do you want to learn today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Format history for Gemini
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const responseText = await chatWithTeacher(history, input);
      
      setMessages(prev => [...prev, { role: 'model', text: responseText || "I didn't catch that, can you say it again?" }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Oops, I'm having trouble thinking right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto bg-white rounded-3xl shadow-xl overflow-hidden border-4 border-yellow-300">
      {/* Header */}
      <div className="bg-yellow-300 p-4 flex items-center justify-center">
        <Bot className="w-8 h-8 text-yellow-800 mr-2" />
        <h2 className="text-2xl font-bold text-yellow-800">Teacher Sparkle</h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-yellow-50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] items-end gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-blue-400' : 'bg-green-400'}`}>
                {msg.role === 'user' ? <User size={16} className="text-white"/> : <Bot size={16} className="text-white"/>}
              </div>
              <div className={`p-4 rounded-2xl text-lg ${
                msg.role === 'user' 
                  ? 'bg-blue-100 text-blue-900 rounded-br-none' 
                  : 'bg-white border-2 border-green-200 text-gray-800 rounded-bl-none shadow-sm'
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border-2 border-green-200 p-4 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-2">
              <Loader2 className="animate-spin text-green-500" />
              <span className="text-gray-500">Thinking...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 bg-white border-t-2 border-yellow-200 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask me anything..."
          className="flex-1 bg-gray-100 border-2 border-gray-200 rounded-full px-6 py-3 text-lg focus:outline-none focus:border-yellow-400 transition-colors"
          disabled={isLoading}
        />
        <Button onClick={handleSend} disabled={isLoading} variant="primary" size="md" className="!px-4">
          <Send size={24} />
        </Button>
      </div>
    </div>
  );
};

export default SmartTeacher;