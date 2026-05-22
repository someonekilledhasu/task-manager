import React from 'react';
import TaskCard from './TaskCard';
import { cn } from '@/lib/utils';

const columns = [
  { id: 'todo', label: 'To Do', color: 'bg-secondary' },
  { id: 'in_progress', label: 'In Progress', color: 'bg-chart-1/10' },
  { id: 'review', label: 'Review', color: 'bg-chart-3/15' },
  { id: 'done', label: 'Done', color: 'bg-chart-2/15' },
];

export default function KanbanBoard({ tasks }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      {columns.map(col => {
        const colTasks = tasks.filter(t => t.status === col.id);
        return (
          <div key={col.id} className="space-y-3">
            <div className="flex items-center gap-2 px-1">
              <div className={cn("w-2 h-2 rounded-full", col.color)} />
              <h3 className="text-sm font-semibold">{col.label}</h3>
              <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                {colTasks.length}
              </span>
            </div>
            <div className="space-y-2 min-h-[100px]">
              {colTasks.map((task, i) => (
                <TaskCard key={task.id} task={task} index={i} />
              ))}
              {colTasks.length === 0 && (
                <div className="rounded-xl border-2 border-dashed border-border p-8 text-center text-xs text-muted-foreground">
                  No tasks
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}