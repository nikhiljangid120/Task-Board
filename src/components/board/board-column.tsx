"use client";

import { Column, Task } from "@/lib/types";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import { TaskCard } from "./task-card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { clsx } from "clsx";

interface BoardColumnProps {
  column: Column;
  tasks: Task[];
  func?: {
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
  }
}

export function BoardColumn({ column, tasks, func }: BoardColumnProps) {
  const { setNodeRef } = useDroppable({
    id: column.id,
    data: {
      type: "Column",
      column,
    },
  });

  const count = tasks.length;

  return (
    <div
      ref={setNodeRef}
      className="glass-panel p-4 rounded-xl flex flex-col gap-4 h-full min-h-[500px] transition-colors"
    >
      <div className="flex justify-between items-center px-2">
        <h3 className="font-bold text-lg tracking-tight flex items-center gap-2">
          {column.title}
          <span className="flex items-center justify-center bg-primary/10 text-primary text-xs font-bold px-2 py-0.5 rounded-full h-6 min-w-6">
            {count}
          </span>
        </h3>
      </div>
      
      <ScrollArea className="flex-1 p-2">
        <div className={clsx("flex flex-col gap-3 min-h-[150px] p-1", {
            // Add visual cue for droppable if needed
        })}>
          <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} func={func} />
            ))}
          </SortableContext>
        </div>
      </ScrollArea>
    </div>
  );
}
