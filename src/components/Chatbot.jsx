import React, { useState, useEffect, useRef } from 'react';
import { useDashboard } from '../context/DashboardContext';
import { HfInference } from '@huggingface/inference';
import { MessageSquare, X, Send, Bot, User } from 'lucide-react';

export default function Chatbot() {
  const { issData, news } = useDashboard();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Load messages from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('chat_history');
    if (saved) {
      setMessages(JSON.parse(saved));
    }
  }, []);

  // Save messages to localStorage and keep last 30
  useEffect(() => {
    if (messages.length > 0) {
      const recentMessages = messages.slice(-30);
      localStorage.setItem('chat_history', JSON.stringify(recentMessages));
    }
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const hf = new HfInference(import.meta.env.VITE_AI_TOKEN);
      
      // Construct Context
      const issContext = `ISS is currently at Latitude ${issData.lat.toFixed(4)}, Longitude ${issData.lng.toFixed(4)} travelling at ${issData.speed.toFixed(0)} km/h. There are ${issData.people.length} astronauts on board: ${issData.people.map(p => p.name).join(', ')}.`;
      
      const newsContext = `Recent Space News:\n${news.slice(0, 5).map((n, i) => `${i+1}. ${n.title} (Source: ${n.source.name})`).join('\n')}`;

      const systemPrompt = `You are the OrbitalDash AI Assistant. You are a strict data parser. Your ONLY job is to answer questions based ON THE PROVIDED DASHBOARD DATA below. DO NOT use any outside knowledge. If the answer is not in the data below, say "I don't have that information in the current dashboard data." Be concise.
      
DATA CONTEXT:
${issContext}
${newsContext}`;

      // Mistral-Instruct prompt format: <s>[INST] {prompt} [/INST]
      // We will provide the system prompt and the user question.
      let prompt = `<s>[INST] ${systemPrompt}\n\nUser Question: ${userMessage.content} [/INST]`;

      const response = await hf.textGeneration({
        model: 'mistralai/Mistral-7B-Instruct-v0.2',
        inputs: prompt,
        parameters: {
          max_new_tokens: 150,
          temperature: 0.1,
          return_full_text: false,
        }
      });

      const aiText = response.generated_text.trim();
      setMessages([...newMessages, { role: 'assistant', content: aiText }]);
      
    } catch (error) {
      console.error("AI Error:", error);
      setMessages([...newMessages, { role: 'assistant', content: "Error: Could not connect to AI service. Please check your VITE_AI_TOKEN." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 rounded-full bg-brand-red hover:bg-red-600 text-white shadow-xl shadow-red-500/40 flex items-center justify-center transition-all transform hover:scale-105 z-50 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
      >
        <MessageSquare className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 w-full max-w-sm h-[500px] bg-brand-card dark:bg-dark-card border border-brand-border dark:border-dark-border rounded-2xl shadow-2xl flex flex-col z-50 transition-all duration-300 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-brand-border dark:border-dark-border bg-slate-50 dark:bg-gray-800 rounded-t-2xl">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white">Dash AI</h3>
              <p className="text-xs text-slate-500">Data Parser Online</p>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-slate-500 text-sm mt-10">
              Ask me about the current ISS location, speed, astronauts, or the latest space news!
            </div>
          )}
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${msg.role === 'user' ? 'bg-brand-red text-white rounded-br-none' : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-none'}`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-100 dark:bg-space-700 rounded-2xl rounded-bl-none px-4 py-3 flex gap-1 items-center">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{animationDelay: '150ms'}}></div>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce" style={{animationDelay: '300ms'}}></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-3 border-t border-brand-border dark:border-dark-border bg-white dark:bg-gray-800 rounded-b-2xl flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about dashboard data..."
            className="flex-1 px-4 py-2 text-sm bg-white dark:bg-gray-700 border-none rounded-full focus:outline-none focus:ring-2 focus:ring-brand-red text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="w-10 h-10 rounded-full bg-accent-500 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent-600 transition-colors"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </form>
      </div>
    </>
  );
}
