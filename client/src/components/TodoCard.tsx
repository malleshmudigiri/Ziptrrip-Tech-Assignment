import type { Todo } from "../types/todo";

interface TodoCardProps {
  todo: Todo;
  onDelete: (id: number) => void;
  onEdit: (todo: Todo) => void;
  onToggle: (todo: Todo) => void;
}

const TodoCard = ({
  todo,
  onDelete,
  onEdit,
  onToggle,
}: TodoCardProps) => {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Header */}
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex-1">
          <h2 className="line-clamp-1 text-xl font-semibold text-slate-800">
            {todo.title}
          </h2>

          <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
            {todo.description || "No description provided."}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            todo.completed
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {todo.completed ? "Completed" : "Pending"}
        </span>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
        <button
          onClick={() => (window.location.href = `/todo.html?id=${todo.id}`)}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          View Details
        </button>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onEdit(todo)}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-indigo-500 hover:text-indigo-600"
          >
            Edit
          </button>

          <button
            onClick={() => onToggle(todo)}
            className={`rounded-lg px-4 py-2 text-sm font-medium text-white transition ${
              todo.completed
                ? "bg-amber-500 hover:bg-amber-600"
                : "bg-emerald-600 hover:bg-emerald-700"
            }`}
          >
            {todo.completed ? "Mark Pending" : "Mark Complete"}
          </button>

          <button
            onClick={() => onDelete(todo.id)}
            className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoCard;