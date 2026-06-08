'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Task, ChatMessage } from '@/lib/types';
import { parseMessageToTask } from '@/lib/mock-ai';

interface AppContextType {
  tasks: Task[];
  messages: ChatMessage[];
  addTask: (task: Task) => void;
  updateTaskStatus: (id: string, status: Task['status']) => void;
  addMessage: (sender: string, text: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', sender: 'Клиент', text: 'Дима, переделай главный баннер к четвергу!', timestamp: '12:01' },
    { id: '2', sender: 'Дима', text: 'Принял, сделаю.', timestamp: '12:02' },
    { id: '3', sender: 'Менеджер', text: 'Надо выставить счет до вечера для ООО Вектор', timestamp: '12:05' },
  ]);

  useEffect(() => {
    const savedTasks = localStorage.getItem('context_ai_tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      const initialTasks: Task[] = [];
      messages.forEach((msg) => {
        const parsed = parseMessageToTask(msg.text, msg.sender);
        if (parsed) initialTasks.push(parsed);
      });
      setTasks(initialTasks);
    }
  }, [messages]);

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('context_ai_tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  const addTask = (task: Task) => setTasks((prev) => [task, ...prev]);

  const updateTaskStatus = (id: string, status: Task['status']) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  };

  const addMessage = (sender: string, text: string) => {
    const newMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      sender,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prev) => [...prev, newMsg]);
    const parsedTask = parseMessageToTask(text, sender);
    if (parsedTask) addTask(parsedTask);
  };

  return (
    <AppContext.Provider value={{ tasks, messages, addTask, updateTaskStatus, addMessage }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProviders');
  return context;
}
