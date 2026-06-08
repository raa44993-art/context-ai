'use client';

import React, { useState, useEffect } from 'react';
import { AppProviders } from './providers';
import ChatSimulator from '@/components/chat-simulator';
import KanbanBoard from '@/components/kanban-board';
import { MessageSquare, LayoutDashboard, Sparkles } from 'lucide-react';

function AppContent() {
  const [activeTab, setActiveTab] = useState<'chat' | 'board'>('chat');

  useEffect(() => {
    if (typeof window !== 'undefined' && window.Telegram?.WebApp) {
      const tg = window.Telegram.WebApp;
      tg.ready();
      tg.expand();
      tg.setHeaderColor('#17212b');
      tg.setBackgroundColor('#0e1621');
    }
  }, []);

  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto">
      <header className="bg-[#17212b] px-4 py-3 border-b border-[#24303f]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#ffb300]" />
              Context AI
            </h1>
            <p className="text-xs text-gray-500">Telegram Mini App</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#4caf50] bg-[#1e2b38] px-2 py-1 rounded-full">
            <span className="w-2 h-2 bg-[#4caf50] rounded-full animate-pulse" />
            AI активен
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden bg-[#0e1621]">
        {activeTab === 'chat' ? <ChatSimulator /> : <KanbanBoard />}
      </main>

      <nav className="bg-[#17212b] border-t border-[#24303f] px-6 py-2 flex justify-center gap-8">
        <button
          type="button"
          onClick={() => setActiveTab('chat')}
          className={`flex flex-col items-center gap-1 w-20 py-1.5 rounded-xl transition ${
            activeTab === 'chat' ? 'text-[#2481cc] font-bold' : 'text-gray-500'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          Рабочий Чат
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('board')}
          className={`flex flex-col items-center gap-1 w-20 py-1.5 rounded-xl transition ${
            activeTab === 'board' ? 'text-[#2481cc] font-bold' : 'text-gray-500'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          Задачи
        </button>
      </nav>
    </div>
  );
}

export default function Home() {
  return (
    <AppProviders>
      <AppContent />
    </AppProviders>
  );
}
