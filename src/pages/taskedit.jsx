import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import TaskForm from '../components/tasks/TaskForm';

export default function TaskEdit() {
  const params = new URLSearchParams(window.location.search);
  const taskId = window.location.pathname.split('/tasks/')[1]?.split('/')[0];

  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => base44.entities.Task.list(),
  });

  const task = tasks.find(t => String(t.id) === taskId);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  if (!task) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Task not found</p>
      </div>
    );
  }

  return <TaskForm task={task} isNew={false} />;
}