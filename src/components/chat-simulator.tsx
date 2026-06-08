'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '@/app/providers';
import { Send, Sparkles } from 'lucide-react';

export default function ChatSimulator() {
  const { messages, tasks, addMessage } = useApp();
  const [inputText, setInputText] = useState('');
  const [sender, setSender] = useState('Клиент');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const textToSend = inputText.trim();
    setInputText('');
    await addMessage(sender, textToSend);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-80px)] bg-[#17212b]">
      <div className="p-3 bg-[#1e2b38] border-b border-[#101921] flex flex-col gap-2 relative z-50">
        <div className="text-xs text-gray-400 font-medium">Симуляция роли в чате:</div>
        <div className="flex gap-2">
          {['Клиент', 'Менеджер', 'Дима'].map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setSender(role)}
              className={`px-3 py-1 rounded-full text-xs cursor-pointer relative z-50 transition-all ${
                sender === role
                  ? 'bg-[#2481cc] text-white font-semibold opacity-100'
                  : 'bg-[#24303f] text-gray-300 opacity-70 hover:opacity-100'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {messages.map((msg) => {
          const isAiCaptured = tasks.some(task => task.originalMessage === msg.text);

          return (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[80%] ${
                msg.sender === 'Дима' ? 'self-end items-end' : 'self-start items-start'
              }`}
            >
              <div className="text-xs text-gray-400 mb-1 px-1">{msg.sender}</div>
              <div
                className={`p-3 rounded-2xl text-sm relative break-words shadow-sm ${
                  msg.sender === 'Дима'
                    ? 'bg-[#2b5278] text-white rounded-tr-none'
                    : 'bg-[#182533] text-white rounded-tl-none'
                }`}
              >
                <div>{msg.text}</div>
                <div className="text-[10px] text-gray-400 text-right mt-1">{msg.timestamp}</div>
              </div>
              
              {isAiCaptured && (
                <div className="flex items-center gap-1 text-[11px] text-[#ffb300] mt-1 px-1 font-medium animate-pulse">
                  <Sparkles size={12} />
                  AI захват
                </div>
              )}
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={handleSend} className="p-3 bg-[#1e2b38] border-t border-[#101921] flex gap-2 items-center relative z-40">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Напишите задачу в свободной форме..."
          className="flex-1 bg-[#24303f] text-white text-sm px-4 py-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2481cc] placeholder:text-gray-500"
        />
        <button
          type="submit"
          className="p-2.5 bg-[#2481cc] hover:bg-[#288ece] text-white rounded-lg transition"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
}
