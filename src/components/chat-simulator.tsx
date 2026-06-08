'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '@/app/providers';
import { Send, Sparkles, User } from 'lucide-react';

export default function ChatSimulator() {
  const { messages, addMessage } = useApp();
  const [inputText, setInputText] = useState('');
  const [sender, setSender] = useState('Клиент');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    addMessage(sender, inputText.trim());
    setInputText('');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 border-b border-[#24303f]">
        <p className="text-xs text-gray-500 mb-2">Симуляция роли в чате:</p>
        <div className="flex gap-2 flex-wrap">
          {['Клиент', 'Менеджер', 'Дима'].map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setSender(role)}
              className={`px-3 py-1 rounded-full text-sm transition ${
                sender === role
                  ? 'bg-[#2481cc] text-white font-semibold'
                  : 'bg-[#24303f] text-gray-300'
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {messages.map((msg) => {
          const isAiTarget = /(надо|сделай|подготовь|выстави|отправь|переделай|проверь)/i.test(
            msg.text
          );
          return (
            <div key={msg.id} className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-semibold text-[#2481cc]">{msg.sender}</span>
                <span className="text-xs text-gray-500 ml-auto">{msg.timestamp}</span>
              </div>
              <div className="bg-[#1e2b38] rounded-lg px-3 py-2 text-sm text-gray-200">
                {msg.text}
              </div>
              {isAiTarget && (
                <div className="flex items-center gap-1 text-xs text-[#ffb300]">
                  <Sparkles className="w-3 h-3" />
                  AI захват
                </div>
              )}
            </div>
          );
        })}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={handleSend} className="px-4 py-3 border-t border-[#24303f] flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Напишите задачу (напр: Сделай макет до вечера)..."
          className="flex-1 bg-[#24303f] text-white text-sm px-4 py-2.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#2481cc] placeholder:text-gray-500"
        />
        <button
          type="submit"
          className="bg-[#2481cc] text-white p-2.5 rounded-lg hover:bg-[#1a6bb0] transition"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
