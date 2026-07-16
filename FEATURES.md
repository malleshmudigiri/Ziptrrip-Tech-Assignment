# Features & Functionalities

## Overview

This application is a Multi Page Application (MPA) built using React.js, TypeScript, Node.js, Express.js, PostgreSQL, and Sequelize.

It provides a complete Todo Management system with CRUD operations.

---

# Frontend Features

## Multi Page Application (MPA)

The application is built as an MPA using Vite.

Pages:

- Home Page (Todo List)
- Todo Details Page

---

## Todo List

The home page displays all todos retrieved from the backend.

Features:

- View all todos
- Responsive card layout
- Status indicator
- Search todos
- Filter completed and pending todos

---

## Create Todo

Users can create a new todo by entering:

- Title
- Description

Validation:

- Title is required.

---

## Update Todo

Users can edit an existing todo.

The form is automatically populated with the selected todo's information.

---

## Delete Todo

Users can delete a todo.

A confirmation dialog is displayed before deletion.

---

## Toggle Todo Status

Users can mark a todo as:

- Completed
- Pending

The status is updated instantly using the backend API.

---

## Todo Details Page

Each todo has a dedicated details page.

Information displayed:

- Title
- Description
- Status
- Created Date
- Updated Date

The page receives the Todo ID as a query parameter.

Example:

```
todo.html?id=1
```

---

## Responsive UI

The application is responsive and works on:

- Desktop
- Tablet
- Mobile

---

# Backend Features

## REST API

Implemented RESTful CRUD APIs.

Supported Operations:

- Get all todos
- Get single todo
- Create todo
- Update todo
- Delete todo

---

## Database

Database:

PostgreSQL

ORM:

Sequelize

---

## Environment Variables

Sensitive information is managed using a `.env` file.

---

## Error Handling

Basic error handling is implemented for:

- Invalid Todo ID
- Database errors
- Missing data

---

# Technologies Used

Frontend

- React.js
- TypeScript
- Tailwind CSS
- Axios
- Vite

Backend

- Node.js
- Express.js
- PostgreSQL
- Sequelize
- dotenv

---

# Future Improvements

- Authentication
- User Accounts
- Pagination
- Sorting
- Categories
- Due Dates
- Unit Tests