"use client";

import { Task } from "@/lib/types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Tag } from "lucide-react";
import { format } from "date-fns";
import { clsx } from "clsx";
import { TaskActions } from "./task-actions";

interface TaskCardProps {
  task: Task;
  func?: { // Placeholder for edit/delete functions passed from parent
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
  }
}

export function TaskCard({ task, func }: TaskCardProps) {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="opacity-30 bg-primary/10 border-2 border-primary border-dashed w-full h-[150px] rounded-lg"
      />
    );
  }

  const priorityColor = {
    LOW: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    MEDIUM: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    HIGH: "bg-red-500/10 text-red-500 border-red-500/20",
  }[task.priority];

  const priorityBorder = {
    LOW: "hover:border-blue-500/50",
    MEDIUM: "hover:border-yellow-500/50",
    HIGH: "hover:border-red-500/50",
  }[task.priority];

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="touch-none relative group animate-fade-in"
    >
      <Card className={`glass-card border-l-4 ${priorityBorder} ${
        task.priority === 'HIGH' ? 'border-l-red-500' : 
        task.priority === 'MEDIUM' ? 'border-l-yellow-500' : 'border-l-blue-500'
      }`}>
        <CardHeader className="p-4 pb-2 space-y-0">
          <div className="flex justify-between items-start gap-2">
            <CardTitle className="text-base font-semibold leading-tight pt-1">
              {task.title}
            </CardTitle>
            <div className="z-10 opacity-0 group-hover:opacity-100 transition-opacity" onPointerDown={(e) => e.stopPropagation()}>
                {/* Drag handle could be implemented, but here we just prevent drag on action button */}
                {func && <TaskActions task={task} onEdit={func.onEdit} />}
            </div>
          </div>
        </CardHeader>
        <div {...attributes} {...listeners}>
          <CardContent className="p-4 pt-2 space-y-3 cursor-grab active:cursor-grabbing">
            {task.description && (
              <p className="text-xs text-muted-foreground line-clamp-2">
                {task.description}
              </p>
            )}
            
            <div className="flex flex-wrap gap-2 items-center justify-between">
              <Badge variant="outline" className={clsx("text-[10px] font-medium border px-2 py-0.5", priorityColor)}>
                {task.priority}
              </Badge>
              {task.dueDate && (
                <div className="flex items-center text-[10px] text-muted-foreground bg-secondary/50 px-2 py-1 rounded-md">
                   <Calendar className="w-3 h-3 mr-1" />
                   {format(new Date(task.dueDate), "MMM d")}
                </div>
              )}
            </div>

            {task.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {task.tags.map((tag) => (
                  <span key={tag} className="flex items-center text-xs text-muted-foreground bg-secondary/50 px-1 rounded">
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </CardContent>
        </div>
      </Card>
    </div>
  );
}
