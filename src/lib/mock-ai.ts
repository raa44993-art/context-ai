import { Task } from './types';

export async function parseMessageToTask(text: string, sender: string): Promise<Task | null> {
  if (!text || text.trim().length < 3) return null;

  try {
    const response = await fetch('/api/parse-task', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, sender }),
    });

    if (!response.ok) return null;
    
    const data = await response.json();
    if (!data || data.isTask === false) return null;

    return {
      id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: data.title || 'Новое поручение',
      assignee: data.assignee || 'Все',
      deadline: data.deadline || 'Без дедлайна',
      status: 'todo',
      originalMessage: text,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
  } catch (error) {
    return null;
  }
}
