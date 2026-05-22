import React from 'react';
import { Link } from 'react-router-dom';
import TaskCard from '../tasks/TaskCard';
import { ArrowRight } from 'lucide-react';

export default function RecentTasks({ tasks }) {
  const recent = tasks.slice(0, 6);

  return (
    <div className="bg-card rounded-xl border border-border">
      <div className="flex items-center justify-between p-5 border-b border-border">
        <h2 className="font-semibold">Recent Tasks</h2>
        <Link to="/tasks" className="text-sm text-primary hover:underline flex items-center gap-1">
          View all <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
      <div className="p-4 space-y-2">
        {recent.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">No tasks yet. Create your first task!</p>
        ) : (
          recent.map((task, i) => <TaskCard key={task.id} task={task} index={i} />)
        )}
      </div>
    </div>
  );
}