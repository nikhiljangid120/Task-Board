"use client";

import { useMemo, useState } from "react";
import {
  DndContext,
  DragOverlay,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragStartEvent,
  DragOverEvent,
  DragEndEvent,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { useTaskStore } from "@/lib/task-store";
import { BoardColumn } from "./board-column";
import { TaskCard } from "./task-card";
import { Task, ColumnId } from "@/lib/types";
import { createPortal } from "react-dom";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { TaskModal } from "./task-modal";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ResetBoard } from "./reset-board";

export function Board() {
  const tasks = useTaskStore((state) => state.tasks);
  const columns = useTaskStore((state) => state.columns);
  const moveTask = useTaskStore((state) => state.moveTask);
  const updateTaskOrder = useTaskStore((state) => state.updateTaskOrder);
  
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
        activationConstraint: {
            distance: 5, // Prevent accidental drags
        },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [priorityFilter, setPriorityFilter] = useState<string>("ALL");
  const [sortBy, setSortBy] = useState<string>("NONE");

  const tasksByColumn = useMemo(() => {
    const map: Record<string, Task[]> = {};
    columns.forEach((col) => {
      let colTasks = tasks.filter((task) => task.columnId === col.id);
      
      // Filter
      if (searchQuery) {
        colTasks = colTasks.filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()));
      }
      if (priorityFilter !== "ALL") {
        colTasks = colTasks.filter(t => t.priority === priorityFilter);
      }

      // Sort
      if (sortBy === "DUE_DATE") {
        colTasks.sort((a, b) => {
            if (!a.dueDate) return 1;
            if (!b.dueDate) return -1;
            return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        });
      } else {
        // Default sort by order (if implemented) or index
        // For now, rely on array order which corresponds to creation/dnd order
      }

      map[col.id] = colTasks;
    });
    return map;
  }, [tasks, columns, searchQuery, priorityFilter, sortBy]);

  function onDragStart(event: DragStartEvent) {
    const { active } = event;
    const task = tasks.find((t) => t.id === active.id);
    if (task) setActiveTask(task);
  }

  function onDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeTask = tasks.find((t) => t.id === activeId);
    const overTask = tasks.find((t) => t.id === overId);

    if (!activeTask) return;

    // Dropping over a column directly (empty column case)
    if (columns.some(col => col.id === overId)) {
        if (activeTask.columnId !== overId) {
             // Explicitly cast overId to any then ColumnId to satisfy TS
            const newCol = overId as unknown as ColumnId;
            moveTask(activeId, newCol);
        }
        return;
    }

    // Dropping over another task
    if (overTask && activeTask.columnId !== overTask.columnId) {
        moveTask(activeId, overTask.columnId as ColumnId);
    }
  }

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    
    if (!over) {
        setActiveTask(null);
        return;
    }

    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeId !== overId) {
        // Reordering within same column or final adjustment
        updateTaskOrder(activeId, overId);
    }

    setActiveTask(null);
  }

  const { deleteTask } = useTaskStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  function handleAdd() {
    setEditingTask(undefined);
    setIsModalOpen(true);
  }

  function handleEdit(task: Task) {
    setEditingTask(task);
    setIsModalOpen(true);
  }

  function handleDelete(id: string) {
    deleteTask(id);
  }

  const func = { onEdit: handleEdit, onDelete: handleDelete };

  return (
    <div className="space-y-4 h-full flex flex-col">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <h2 className="text-2xl font-bold">Board</h2>
            
            <div className="flex flex-wrap items-center gap-2">
                <Input 
                    placeholder="Search tasks..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-[150px] md:w-[200px] glass-input"
                />
                
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                    <SelectTrigger className="w-[130px] glass-input">
                        <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="ALL">All Priorities</SelectItem>
                        <SelectItem value="LOW">Low</SelectItem>
                        <SelectItem value="MEDIUM">Medium</SelectItem>
                        <SelectItem value="HIGH">High</SelectItem>
                    </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[130px] glass-input">
                        <SelectValue placeholder="Sort By" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="NONE">Default</SelectItem>
                        <SelectItem value="DUE_DATE">Due Date</SelectItem>
                    </SelectContent>
                </Select>

                <ResetBoard />

                <Button onClick={handleAdd} className="glass-button">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Task
                </Button>
            </div>
       </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragEnd={onDragEnd}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1 min-h-0">
          {columns.map((column) => (
            <BoardColumn
              key={column.id}
              column={column}
              tasks={tasksByColumn[column.id] || []}
              func={func}
            />
          ))}
        </div>

        {typeof document !== 'undefined' && createPortal(
          <DragOverlay>
            {activeTask ? <TaskCard task={activeTask} /> : null}
          </DragOverlay>,
          document.body
        )}
      </DndContext>

      <TaskModal 
        isOpen={isModalOpen} 
        onOpenChange={setIsModalOpen} 
        task={editingTask} 
      />
    </div>
  );
}
