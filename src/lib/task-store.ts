import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Task, Column, ColumnId } from './types';
import { v4 as uuidv4 } from 'uuid';

interface ActivityLog {
  id: string;
  action: 'create' | 'update' | 'move' | 'delete';
  taskId: string;
  taskTitle: string;
  timestamp: Date;
  details?: string;
}

interface TaskState {
  tasks: Task[];
  columns: Column[];
  activityLog: ActivityLog[];
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  moveTask: (id: string, newColumnId: ColumnId, newOrder?: number) => void;
  updateTaskOrder: (activeId: string, overId: string) => void; 
  resetBoard: () => void;
}

const INITIAL_COLUMNS: Column[] = [
  { id: 'TODO', title: 'Todo' },
  { id: 'DOING', title: 'Doing' },
  { id: 'DONE', title: 'Done' },
];

export const useTaskStore = create<TaskState>()(
  persist(
    (set, get) => ({
      tasks: [],
      columns: INITIAL_COLUMNS,
      activityLog: [],
      addTask: (task) =>
        set((state) => {
          const newTask: Task = {
            ...task,
            id: uuidv4(),
            createdAt: new Date(),
          };
          return {
            tasks: [...state.tasks, newTask],
            activityLog: [
              {
                id: uuidv4(),
                action: 'create',
                taskId: newTask.id,
                taskTitle: newTask.title,
                timestamp: new Date(),
                details: `Task created in ${task.columnId}`,
              },
              ...state.activityLog,
            ],
          };
        }),
      updateTask: (id, updates) =>
        set((state) => {
          const task = state.tasks.find((t) => t.id === id);
          if (!task) return state;
          return {
            tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
            activityLog: [
              {
                id: uuidv4(),
                action: 'update',
                taskId: id,
                taskTitle: task.title,
                timestamp: new Date(),
                details: `Task updated`,
              },
              ...state.activityLog,
            ],
          };
        }),
      deleteTask: (id) =>
        set((state) => {
          const task = state.tasks.find((t) => t.id === id);
          return {
            tasks: state.tasks.filter((t) => t.id !== id),
            activityLog: [
              {
                id: uuidv4(),
                action: 'delete',
                taskId: id,
                taskTitle: task?.title || 'Unknown',
                timestamp: new Date(),
                details: `Task deleted`,
              },
              ...state.activityLog,
            ],
          };
        }),
      moveTask: (id, newColumnId) =>
        set((state) => {
          const task = state.tasks.find((t) => t.id === id);
          if (!task) return state;
          if (task.columnId === newColumnId) return state; // No change
          
          return {
            tasks: state.tasks.map((t) =>
              t.id === id ? { ...t, columnId: newColumnId } : t
            ),
            activityLog: [
              {
                id: uuidv4(),
                action: 'move',
                taskId: id,
                taskTitle: task.title,
                timestamp: new Date(),
                details: `Moved to ${newColumnId}`,
              },
              ...state.activityLog,
            ],
          };
        }),
        updateTaskOrder: (activeId: string, overId: string) => {
          // This allows reordering within same column or across columns via drag
          // Typically dnd-kit handles the array order, we just need to update state.
          // For now, simpler implementation: rely on columnId.
          // If we want exact order persistence, we need to manipulate the array order.
          
          set((state) => {
              const oldIndex = state.tasks.findIndex((t) => t.id === activeId);
              const newIndex = state.tasks.findIndex((t) => t.id === overId);
              
              if (oldIndex === -1 || newIndex === -1) return state;

              const newTasks = [...state.tasks];
              const [movedTask] = newTasks.splice(oldIndex, 1);
              newTasks.splice(newIndex, 0, movedTask);
              
              // Also update column if different? 
              // dnd-kit usually handles this by separate events.
              
              return { tasks: newTasks };
          });
        },
      resetBoard: () =>
        set({
          tasks: [],
          activityLog: [],
        }),
    }),
    {
      name: 'task-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
