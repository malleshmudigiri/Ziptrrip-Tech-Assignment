import { Request, Response } from "express";
import { Todo } from "../models/Todos";

// GET /todos
export const getTodos = async (
  req: Request,
  res: Response
) => {
  try {
    const todos = await Todo.findAll({
      order: [["createdAt", "DESC"]],
    });

    res.json(todos);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch todos",
    });
  }
};

// GET /todos/:id
export const getTodo = async (
  req: Request,
  res: Response
) => {
  try {
    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.json(todo);
  } catch (err) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// POST /todos
export const createTodo = async (
  req: Request,
  res: Response
) => {
  try {
    const todo = await Todo.create({
      title: req.body.title,
      description: req.body.description,
    });

    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({
      message: "Failed to create todo",
    });
  }
};

// PUT /todos/:id
export const updateTodo = async (
  req: Request,
  res: Response
) => {
  try {
    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    await todo.update(req.body);

    res.json(todo);
  } catch (err) {
    res.status(500).json({
      message: "Failed to update todo",
    });
  }
};

// DELETE /todos/:id
export const deleteTodo = async (
  req: Request,
  res: Response
) => {
  try {
    const todo = await Todo.findByPk(req.params.id);

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    await todo.destroy();

    res.json({
      message: "Todo deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to delete todo",
    });
  }
};