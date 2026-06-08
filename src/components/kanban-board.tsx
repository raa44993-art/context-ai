'use client';

import React from 'react';
import { useApp } from '@/app/providers';
import { Calendar, User, ArrowRightLeft, MessageSquare } from 'lucide-react';
import { TaskStatus } from '@/lib/types';

export default function KanbanBoard() {
  const { tasks, updateTaskStatus } = useApp();

  const columns: { id: TaskStatus; label: string; color: string }[] = [
    { id: 'todo', label: 'План (AI)', color: 'border-t-2 border-t-[#ffb300] bg-[#1e2b38]' },
    { id: 'in_progress', label: 'В работе', color: 'border-t-2 border-t-[#2481cc] bg-[#1e2b38]' },
    { id: 'done', label: 'Готово', color: 'border-t-2 border-t-[#4caf50] bg-[#1e2b38]' },
  ];

  return (
    <div className="flex flex-col h-full px-4 py-3">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold">Управление Контекстом</h2>
        <span className="text-sm text-gray-400">Всего: {tasks.length}</span>
      </div>

      <div className="flex gap-3 overflow-x-auto flex-1 pb-2">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.id);
          return (
            <div
              key={col.id}
              className={`min-w-[200px] flex-1 rounded-xl p-3 flex flex-col ${col.color} shadow-lg`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold">{col.label}</span>
                <span className="text-xs bg-[#24303f] px-2 py-0.5 rounded-full">
                  {colTasks.length}
                </span>
              </div>

              <div className="flex flex-col gap-2 flex-1 overflow-y-auto">
                {colTasks.length === 0 ? (
                  <p className="text-xs text-gray-500 text-center py-4">Пусто</p>
                ) : (
                  colTasks.map((task) => (
                    <div key={task.id} className="bg-[#17212b] rounded-lg p-3 text-sm">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <p className="font-medium text-white leading-tight">{task.title}</p>
                        <button
                          type="button"
                          onClick={() =>
                            updateTaskStatus(
                              task.id,
                              task.status === 'todo'
                                ? 'in_progress'
                                : task.status === 'in_progress'
                                  ? 'done'
                                  : 'todo'
                            )
                          }
                          className="text-gray-500 hover:text-[#2481cc] p-1 bg-[#1e2b3a] rounded transition shrink-0"
                        >
                          <ArrowRightLeft className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-400 mb-1">
                        <User className="w-3 h-3" />
                        {task.assignee}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-400 mb-2">
                        <Calendar className="w-3 h-3" />
                        {task.deadline}
                      </div>
                      <div className="flex items-start gap-1 text-xs text-gray-500 border-t border-[#24303f] pt-2">
                        <MessageSquare className="w-3 h-3 mt-0.5 shrink-0" />
                        <span>Из чата: {task.originalMessage}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
