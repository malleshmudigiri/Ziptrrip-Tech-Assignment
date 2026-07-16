import { useEffect, useState } from "react";
import { getTodo } from "../api/todoApi";
import Loader from "../components/Loader";
import type { Todo } from "../types/todo";

const TodoDetails = () => {
  const [todo, setTodo] = useState<Todo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTodo = async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const id = params.get("id");

        if (!id) {
          setLoading(false);
          return;
        }

        const response = await getTodo(Number(id));
        setTodo(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadTodo();
  }, []);

  if (loading) {
    return <Loader />;
  }

  if (!todo) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100 px-6">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
          <h2 className="text-2xl font-bold text-slate-800">
            Todo Not Found
          </h2>

          <p className="mt-3 text-slate-500">
            The requested todo could not be found.
          </p>

          <button
            onClick={() => (window.location.href = "/")}
            className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
          >
            ← Back to Todos
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}

      <header className="bg-indigo-600 shadow-lg">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Todo Details
            </h1>

            <p className="text-indigo-100">
              View complete information about your task.
            </p>
          </div>

          <button
            onClick={() => (window.location.href = "/")}
            className="rounded-xl bg-white px-5 py-3 font-medium text-indigo-600 transition hover:bg-slate-100"
          >
            ← Back
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          {/* Title */}

          <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-800">
                {todo.title}
              </h2>

              <p className="mt-2 text-slate-500">
                Task overview and details
              </p>
            </div>

            <span
              className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold ${
                todo.completed
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {todo.completed ? "Completed" : "Pending"}
            </span>
          </div>

          {/* Information Grid */}

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-5">
              <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                Description
              </h3>

              <p className="leading-7 text-slate-700">
                {todo.description || "No description available."}
              </p>
            </div>

            <div className="rounded-xl bg-slate-50 p-5">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
                Details
              </h3>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="font-medium text-slate-600">
                    Status
                  </span>

                  <span className="font-semibold text-slate-800">
                    {todo.completed ? "Completed" : "Pending"}
                  </span>
                </div>

                <div className="flex justify-between border-b border-slate-200 pb-2">
                  <span className="font-medium text-slate-600">
                    Created
                  </span>

                  <span className="text-right text-slate-800">
                    {new Date(todo.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="font-medium text-slate-600">
                    Last Updated
                  </span>

                  <span className="text-right text-slate-800">
                    {new Date(todo.updatedAt).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}

          <div className="mt-8 flex justify-end">
            <button
              onClick={() => (window.location.href = "/")}
              className="rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
            >
              Back to Todo List
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TodoDetails;