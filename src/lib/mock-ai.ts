import { Task } from './types';

export function parseMessageToTask(text: string, sender: string): Task | null {
  const taskKeywords = /(?:надо|сделай|подготовь|выстави|отправь|переделай|проверь|запиши)/i;
  const deadlineKeywords = /(?:к|до|в|на)\s+([а-яА-Я0-9a-zA-Z\s]+)/i;
  const assigneeKeywords = /([А-Я][а-я]+|Дима|Вася|Петя|Аня|Оля|Катя|Игорь),/i;

  if (!taskKeywords.test(text)) return null;

  const assigneeMatch = text.match(assigneeKeywords);
  const assignee = assigneeMatch ? assigneeMatch[1] : 'Все';

  const deadlineMatch = text.match(deadlineKeywords);
  const deadline = deadlineMatch ? deadlineMatch[1].trim() : 'Без дедлайна';

  let title = text.replace(assigneeKeywords, '').replace(deadlineKeywords, '').trim();
  if (title.length > 60) title = title.substring(0, 57) + '...';

  return {
    id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    title: title || 'Новое поручение',
    assignee,
    deadline,
    status: 'todo',
    originalMessage: text,
    createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
}
