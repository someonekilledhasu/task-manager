import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { CheckSquare, Clock, AlertTriangle, CheckCircle2, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { isPast, isToday } from 'date-fns';
import StatCard from '../components/dashboard/StatCard';
import RecentTasks from '../components/dashboard/RecentTasks';
import CategoryBreakdown from '../components/dashboard/CategoryBreakdown';

export default function Dashboard() {
  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => base44.entities.Task.list('-created_date'),
  });

  const stats = {
    total: tasks.length,
    inProgress: tasks.filter(t => t.status === 'in_progress').length,
    overdue: tasks.filter(t => t.due_date && isPast(new Date(t.due_date)) && !isToday(new Date(t.due_date)) && t.status !== 'done').length,
    completed: tasks.filter(t => t.status === 'done').length,
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of your tasks and progress</p>
        </div>
        <Link to="/tasks/new">
          <Button className="gap-2 shadow-sm">
            <Plus className="w-4 h-4" />
            New Task
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Tasks" value={stats.total} icon={CheckSquare} color="bg-primary/10 text-primary" />
        <StatCard title="In Progress" value={stats.inProgress} icon={Clock} color="bg-chart-1/10 text-chart-1" />
        <StatCard title="Overdue" value={stats.overdue} icon={AlertTriangle} color="bg-destructive/10 text-destructive" />
        <StatCard title="Completed" value={stats.completed} icon={CheckCircle2} color="bg-chart-2/15 text-chart-2" subtitle={tasks.length > 0 ? `${Math.round((stats.completed / tasks.length) * 100)}% completion rate` : undefined} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <RecentTasks tasks={tasks} />
        </div>
        <CategoryBreakdown tasks={tasks} />
      </div>
    </div>
  );
}