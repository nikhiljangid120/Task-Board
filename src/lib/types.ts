export interface User {
  email: string;
  name?: string;
}

export type Priority = "LOW" | "MEDIUM" | "HIGH";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  dueDate?: Date;
  tags: string[]; // comma separated strings for now
  createdAt: Date;
  columnId: string;
  order: number; // for sorting order within column
}

export type ColumnId = "TODO" | "DOING" | "DONE";

export interface Column {
  id: ColumnId;
  title: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, rememberMe?: boolean) => void;
  logout: () => void;
}
