"use server";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: "pendente" | "concluída";
}

let tasks: Task[] = [];

export async function getTasks(): Promise<Task[]> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  return [...tasks];
}


export async function addTask(task: { title: string; description?: string }) {
  const newTask: Task = {
    id: Date.now(),
    title: task.title,
    description: task.description || "",
    status: "pendente",
  };
  tasks.push(newTask);
  return newTask;
}


export async function updateTask(id: number, updates: Partial<Task>): Promise<Task | null> {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return null;
  tasks[index] = { ...tasks[index], ...updates };
  return tasks[index];
}


export async function deleteTask(id: number): Promise<boolean> {
  const initialLength = tasks.length;
  tasks = tasks.filter((t) => t.id !== id);
  return tasks.length < initialLength;
}
