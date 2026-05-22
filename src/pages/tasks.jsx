import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Plus, LayoutGrid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import TaskFilters from '../components/tasks/TaskFilters';
import TaskCard from '../components/tasks/TaskCard';
import KanbanBoard from '../components/tasks/KanbanBoard';
import { cn } from '@/lib/utils';

export default function Tasks() {
  const [view, setView] = useState('board');
  const [filters, setFilters] = useState({ search: '', status: 'all', priority: 'all', category: 'all' });

  const { data: tasks = [], isLoading } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => base44.entities.Task.list('-created_date'),
  });

  const filteredTasks = tasks.filter(task => {
    const searchMatch = !filters.search || 
      task.title?.toLowerCase().includes(filters.search.toLowerCase()) ||
      task.description?.toLowerCase().includes(filters.search.toLowerCase());
    const statusMatch = filters.status === 'all' || task.status === filters.status;
    const priorityMatch = filters.priority === 'all' || task.priority === filters.priority;
    const categoryMatch = filters.category === 'all' || task.category === filters.category;
    return searchMatch && statusMatch && priorityMatch && categoryMatch;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="w-8 h-8 border-4 border-muted border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
          <p className="text-muted-foreground mt-1">{filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex rounded-lg border border-border overflow-hidden">
            <button
              onClick={() => setView('board')}
              className={cn("p-2 transition-colors", view === 'board' ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-muted')}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setView('list')}
              className={cn("p-2 transition-colors", view === 'list' ? 'bg-primary text-primary-foreground' : 'bg-card hover:bg-muted')}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
          <Link to="/tasks/new">
            <Button className="gap-2 shadow-sm">
              <Plus className="w-4 h-4" />
              New Task
            </Button>
          </Link>
        </div>
      </div>

      <TaskFilters filters={filters} onFilterChange={setFilters} />

      {view === 'board' ? (
        <KanbanBoard tasks={filteredTasks} />
      ) : (
        <div className="space-y-2">
          {filteredTasks.length === 0 ? (
            <div className="bg-card rounded-xl border border-border p-12 text-center">
              <p className="text-muted-foreground">No tasks match your filters</p>
            </div>
          ) : (
            filteredTasks.map((task, i) => <TaskCard key={task.id} task={task} index={i} />)
          )}
        </div>
      )}
    </div>
  );
}