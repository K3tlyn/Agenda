"use client";

import { useEffect, useState } from "react";
import { getTasks, addTask, updateTask, deleteTask } from "./actions/tasks"; // ✅ Caminho correto

interface Task {
  id: number;
  title: string;
  description: string;
  status: "pendente" | "concluída";
}

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

 
  useEffect(() => {
    const loadTasks = async () => {
      const data = await getTasks();
      setTasks(data);
    };
    loadTasks();
  }, []);


  const handleAdd = async () => {
    if (!title.trim()) return;
    const newTask = await addTask({ title, description });
    setTasks((prev) => [...prev, newTask]);
    setTitle("");
    setDescription("");
  };


  const toggleStatus = async (id: number, currentStatus: string) => {
    const updated = await updateTask(id, {
      status: currentStatus === "pendente" ? "concluída" : "pendente",
    });
    if (updated) {
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    }
  };


  const handleDelete = async (id: number) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center py-12 px-4">
      <h1 className="text-4xl font-bold mb-8 text-center text-white">🗂️ Lista de Tarefas</h1>


      <div className="bg-zinc-900 p-6 rounded-2xl shadow-lg w-full max-w-md mb-10">
        <h2 className="text-lg font-semibold mb-4 text-gray-200">Adicionar nova tarefa</h2>
        <input
          type="text"
          placeholder="Título da tarefa"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-3 p-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Descrição (opcional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full mb-4 p-3 bg-zinc-800 border border-zinc-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
        />
        <button
          onClick={handleAdd}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-medium py-2 rounded-lg transition-all"
        >
          Adicionar
        </button>
      </div>


      <div className="w-full max-w-2xl space-y-4">
        {tasks.length === 0 && (
          <p className="text-gray-400 text-center">Nenhuma tarefa encontrada </p>
        )}

        {tasks.map((task) => (
          <div
            key={task.id}
            className={`p-5 rounded-xl shadow-md border transition-all flex flex-col md:flex-row md:items-center md:justify-between ${
              task.status === "concluída"
                ? "bg-green-900/40 border-green-700"
                : "bg-zinc-900 border-zinc-800"
            }`}
          >
            <div>
              <h3
                className={`text-xl font-semibold ${
                  task.status === "concluída" ? "line-through text-gray-400" : ""
                }`}
              >
                {task.title}
              </h3>
              <p className="text-sm text-gray-400">{task.description}</p>
            </div>

            <div className="flex gap-2 mt-3 md:mt-0">
              <button
                onClick={() => toggleStatus(task.id, task.status)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  task.status === "pendente"
                    ? "bg-green-600 hover:bg-green-500 text-white"
                    : "bg-yellow-500 hover:bg-yellow-400 text-black"
                }`}
              >
                {task.status === "pendente" ? "Concluir" : "Reabrir"}
              </button>

              <button
                onClick={() => handleDelete(task.id)}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 hover:bg-red-500 text-white"
              >
                Excluir
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
