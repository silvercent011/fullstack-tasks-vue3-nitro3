import type { InjectionKey } from "vue";

export type TaskStatus = "pending" | "doing" | "completed";

export type Task = {
  id: number;
  title: string;
  status: TaskStatus;
};

export interface TaskListProps {
  tasks: Task[];
}

export interface TaskItemProps {
  task: Task;
}

export interface TaskDialogEmits {
  save: [title: string];
}

export const FetchTaskKey = Symbol() as InjectionKey<() => Promise<void>>;
