# Ziptrrip Todo Application

A full-stack Todo Application built as part of the Ziptrrip Technical Assignment.

The application is built using **React.js (TypeScript)** for the frontend and **Node.js + Express + PostgreSQL + Sequelize** for the backend. It follows a **Multi Page Application (MPA)** architecture and provides complete CRUD functionality for managing todos.

---

## Tech Stack

### Frontend
- React.js
- TypeScript
- Vite (MPA)
- Tailwind CSS
- Axios

### Backend
- Node.js
- Express.js
- TypeScript
- PostgreSQL
- Sequelize ORM

---

## Features

### Frontend
- Multi Page Application (MPA)
- Responsive UI
- Create Todo
- Edit Todo
- Delete Todo
- Mark Todo as Complete/Pending
- Search Todos
- Filter Todos
- View Todo Details Page
- Loading State
- Empty State

### Backend
- RESTful CRUD APIs
- PostgreSQL Database
- Sequelize ORM
- Environment Variables using dotenv
- Error Handling

---

## Project Structure

```
Todos-Assignment-Ziptrrip
│
├── client
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── pages
│   │   ├── types
│   │   └── ...
│   └── package.json
│
├── server
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   └── ...
│   └── package.json
│
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone <your-github-repository-url>

cd Todos-Assignment-Ziptrrip
```

---

# Backend Setup

```bash
cd server

npm install

npm run dev
```

Create a `.env` file inside the **server** folder.

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=todo_db
DB_USER=postgres
DB_PASSWORD=your_password
```

---

# Frontend Setup

```bash
cd client

npm install

npm run dev
```

Frontend runs on

```
http://localhost:5173
```

Backend runs on

```
http://localhost:5000
```

---

# REST API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/:id` | Get a single todo |
| POST | `/api/todos` | Create a new todo |
| PUT | `/api/todos/:id` | Update a todo |
| DELETE | `/api/todos/:id` | Delete a todo |

---

## Sample Request

### Create Todo

**POST** `/api/todos`

```json
{
  "title": "Complete Assignment",
  "description": "Finish Ziptrrip Todo Application"
}
```

---

### Update Todo

**PUT** `/api/todos/1`

```json
{
  "title": "Complete Assignment",
  "description": "Assignment Submitted",
  "completed": true
}
```

---

## Database

The application uses **PostgreSQL** with **Sequelize ORM**.

The Todo model contains the following fields:

| Field | Type |
|------|------|
| id | Integer |
| title | String |
| description | Text |
| completed | Boolean |
| createdAt | Date |
| updatedAt | Date |

---

## Assignment Requirements Covered

### Frontend

- React.js
- TypeScript
- Multi Page Application (MPA)
- Todo List Page
- Todo Details Page
- Responsive Design

### Backend

- Express.js
- TypeScript
- CRUD APIs
- PostgreSQL Database
- Sequelize ORM

---

## Future Improvements

- User Authentication
- Pagination
- Sorting
- Categories


---

## Author

**Mallesh Mudigiri**

Frontend / Full Stack Developer
