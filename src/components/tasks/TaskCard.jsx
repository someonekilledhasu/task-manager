import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Calendar, Flag, ArrowRight } from 'lucide-react';
import { format, isPast, isToday } from 'date-fns';
import { cn } from '@/lib/utils';

const priorityConfig = {
  low: { label: 'Low', class: 'bg-secondary text-secondary-foreground' },
  medium: { label: 'Medium', class: 'bg-accent text-accent-foreground' },
  high: { label: 'High', class: 'bg-chart-4/15 text-chart-4' },
  urgent: { label: 'Urgent', class: 'bg-destructive/10 text-destructive' },
};

const statusConfig = {
  todo: { label: 'To Do', class: 'bg-secondary text-secondary-foreground' },
  in_progress: { label: 'In Progress', class: 'bg-chart-1/10 text-chart-1' },
  review: { label: 'Review', class: 'bg-chart-3/15 text-chart-3' },
  done: { label: 'Done', class: 'bg-chart-2/15 text-chart-2' },
};

const categoryConfig = {
  development: 'bg-chart-1/10 text-chart-1',
  design: 'bg-chart-3/15 text-chart-3',
  marketing: 'bg-chart-4/15 text-chart-4',
  operations: 'bg-chart-5/15 text-chart-5',
  personal: 'bg-chart-2/15 text-chart-2',
  other: 'bg-secondary text-secondary-foreground',
};

export default function TaskCard({ task, index = 0 }) {
  const navigate = useNavigate();
  const priority = priorityConfig[task.priority] || priorityConfig.medium;
  const status = statusConfig[task.status] || statusConfig.todo;
  const isOverdue = task.due_date && isPast(new Date(task.due_date)) && !isToday(new Date(task.due_date)) && task.status !== 'done';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      onClick={() => navigate(`/tasks/${task.id}/edit`)}
      className={cn(
        "group bg-card rounded-xl border border-border p-4 cursor-pointer transition-all duration-200",
        "hover:shadow-md hover:border-primary/20",
        task.status === 'done' && 'opacity-70'
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className={cn(
            "font-semibold text-sm leading-snug",
            task.status === 'done' && 'line-through text-muted-foreground'
          )}>
            {task.title}
          </h3>
          {task.description && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{task.description}</p>
          )}
        </div>
        <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5" />
      </div>

      <div className="flex flex-wrap items-center gap-1.5 mt-3">
        <Badge variant="secondary" className={cn("text-[10px] px-2 py-0.5 font-medium", status.class)}>
          {status.label}
        </Badge>
        <Badge variant="secondary" className={cn("text-[10px] px-2 py-0.5 font-medium gap-1", priority.class)}>
          <Flag className="w-2.5 h-2.5" />
          {priority.label}
        </Badge>
        {task.category && (
          <Badge variant="secondary" className={cn("text-[10px] px-2 py-0.5 font-medium", categoryConfig[task.category] || categoryConfig.other)}>
            {task.category.replace(/_/g, ' ')}
          </Badge>
        )}
        {task.due_date && (
          <Badge variant="secondary" className={cn(
            "text-[10px] px-2 py-0.5 font-medium gap-1",
            isOverdue ? 'bg-destructive/10 text-destructive' : 'bg-secondary text-secondary-foreground'
          )}>
            <Calendar className="w-2.5 h-2.5" />
            {format(new Date(task.due_date), 'MMM d')}
          </Badge>
        )}
      </div>
    </motion.div>
  );
}