import { useEffect, useState } from "react";
import {
  createTodo,
  deleteTodo,
  getTodos,
  updateTodo,
} from "../api/todoApi";
import Filter from "../components/Filter";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import TodoCard from "../components/TodoCard";
import TodoForm from "../components/TodoForm";
import type { Todo } from "../types/todo";

const Home = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  const loadTodos = async () => {
    try {
      setLoading(true);

      const response = await getTodos();

      setTodos(response.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTodos();
  }, []);

  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this todo?")) return;

    await deleteTodo(id);

    loadTodos();
  };

  const handleToggle = async (todo: Todo) => {
    await updateTodo(todo.id, {
      completed: !todo.completed,
    });

    loadTodos();
  };

  const handleSubmit = async (todo: Partial<Todo>) => {
    if (editingTodo) {
      await updateTodo(editingTodo.id, todo);
      setEditingTodo(null);
    } else {
      await createTodo(todo);
    }

    loadTodos();
  };

  const filteredTodos = todos.filter((todo) => {
    const matchSearch = todo.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter =
      filter === "all"
        ? true
        : filter === "completed"
        ? todo.completed
        : !todo.completed;

    return matchSearch && matchFilter;
  });

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}

      <header className="bg-indigo-600 shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Todo Manager
            </h1>

            <p className="text-indigo-100">
              Organize your daily tasks efficiently.
            </p>
          </div>

          <div className="rounded-xl bg-white px-5 py-3 shadow">
            <p className="text-sm text-gray-500">
              Total Todos
            </p>

            <h2 className="text-2xl font-bold text-indigo-600">
              {todos.length}
            </h2>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">

        {/* Search & Filter */}

        <div className="mb-8 rounded-2xl bg-white p-6 shadow">
          <div className="grid gap-4 md:grid-cols-4">

            <div className="md:col-span-3">
              <SearchBar
                value={search}
                onChange={setSearch}
              />
            </div>

            <Filter
              value={filter}
              onChange={setFilter}
            />

          </div>
        </div>

        {/* Form */}

        <div className="mb-8 rounded-2xl bg-white p-6 shadow">
          <TodoForm
            editingTodo={editingTodo}
            onSubmit={handleSubmit}
          />
        </div>

        {/* Todos */}

        {loading ? (
          <Loader />
        ) : filteredTodos.length === 0 ? (
          <div className="rounded-2xl bg-white p-12 text-center shadow">
            <h2 className="text-2xl font-semibold text-gray-700">
              No Todos Found
            </h2>

            <p className="mt-2 text-gray-500">
              Add a new task to get started.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredTodos.map((todo) => (
              <TodoCard
                key={todo.id}
                todo={todo}
                onDelete={handleDelete}
                onEdit={setEditingTodo}
                onToggle={handleToggle}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;