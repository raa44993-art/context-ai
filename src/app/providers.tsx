'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Task, ChatMessage } from '@/lib/types';
import { parseMessageToTask } from '@/lib/mock-ai';

interface AppContextType {
  messages: ChatMessage[];
  tasks: Task[];
  addMessage: (sender: string, text: string) => Promise<void>;
  updateTaskStatus: (id: string, status: Task['status']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'Клиент', text: 'Дима, переделай главный баннер к четвергу!', timestamp: '12:01' },
    { id: '2', sender: 'Дима', text: 'Принял, сделаю.', timestamp: '12:02' },
    { id: '3', sender: 'Менеджер', text: 'Надо выставить счет до вечера для ООО Вектор', timestamp: '12:05' }
  ]);

  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem('context_ai_tasks');
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      } else {
        const initialTasks: Task[] = [];
        messages.forEach(async (msg) => {
          const parsed = await parseMessageToTask(msg.text, msg.sender);
          if (parsed) initialTasks.push(parsed);
        });
        setTasks(initialTasks);
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    try {
      if (tasks.length > 0) {
        localStorage.setItem('context_ai_tasks', JSON.stringify(tasks));
      }
    } catch (e) {
      console.error(e);
    }
  }, [tasks]);

  const addMessage = async (sender: string, text: string) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg: ChatMessage = { id: `msg_${Date.now()}`, sender, text, timestamp: time };
    
    setMessages(prev => [...prev, newMsg]);

    const parsedTask = await parseMessageToTask(text, sender);
    if (parsedTask) {
      setTasks(prev => [parsedTask, ...prev]);
    }
  };

  const updateTaskStatus = (id: string, status: Task['status']) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
  };

  return (
    <AppContext.Provider value={{ messages, tasks, addMessage, updateTaskStatus }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProviders');
  return context;
}
