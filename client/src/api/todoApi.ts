import axios from "axios";
import type { CreateTodo, UpdateTodo } from "../types/todo";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

interface TodoQuery {
  search?: string;
  completed?: boolean;
}

export const getTodos = (params?: TodoQuery) =>
  API.get("/todos", { params });

export const getTodo = (id: number) =>
  API.get(`/todos/${id}`);

export const createTodo = (todo: CreateTodo) =>
  API.post("/todos", todo);

export const updateTodo = (
  id: number,
  todo: UpdateTodo
) => API.put(`/todos/${id}`, todo);

export const deleteTodo = (id: number) =>
  API.delete(`/todos/${id}`);