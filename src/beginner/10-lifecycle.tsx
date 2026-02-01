// 10 - Lifecycle (useEffect)

import React, { useState, useEffect } from "react";

interface TodoType {
  id: number;
  text: string;
  completed: boolean;
}

const INITIAL_TODOS: TodoType[] = [
  { id: 1, text: "Learn React Components", completed: false },
  { id: 2, text: "Understand Props", completed: true },
  { id: 3, text: "Build Todo App", completed: false },
];

interface TodoHeaderProps {
  title: string;
  subtitle: string;
}

export const TodoHeader: React.FC<TodoHeaderProps> = ({ title, subtitle }) => {
  return (
    <header style={{ textAlign: "center", marginBottom: "30px" }}>
      <h1>{title}</h1>
      <p style={{ color: "#666" }}>{subtitle}</p>
    </header>
  );
};

interface TodoItemProps {
  text: string;
  completed: boolean;
  onToggle: () => void;
  onDelete: () => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  text,
  completed,
  onToggle,
  onDelete,
}) => {
  return (
    <div
      style={{
        padding: "15px",
        margin: "10px 0",
        border: "1px solid #ddd",
        borderRadius: "8px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <input
        type="checkbox"
        checked={completed}
        onChange={onToggle}
        style={{ cursor: "pointer" }}
      />
      <span
        style={{
          flex: 1,
          textDecoration: completed ? "line-through" : "none",
          cursor: "pointer",
        }}
        onClick={onToggle}
      >
        {text}
      </span>
      <button
        onClick={onDelete}
        style={{
          padding: "5px 10px",
          background: "#dc3545",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Delete
      </button>
    </div>
  );
};

interface TodoFooterProps {
  completedCount: number;
  totalCount: number;
}

export const TodoFooter: React.FC<TodoFooterProps> = ({
  completedCount,
  totalCount,
}) => {
  return (
    <footer
      style={{
        textAlign: "center",
        marginTop: "30px",
        paddingTop: "20px",
        borderTop: "1px solid #ddd",
      }}
    >
      <p style={{ color: "#666", fontSize: "14px" }}>
        {completedCount} of {totalCount} tasks completed
      </p>
    </footer>
  );
};

interface CardProps {
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children }) => {
  return (
    <div
      style={{
        border: "2px solid #007bff",
        borderRadius: "8px",
        padding: "20px",
        margin: "10px 0",
      }}
    >
      {children}
    </div>
  );
};

export default function LifecycleDemo() {
  const [todos, setTodos] = useState<TodoType[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : INITIAL_TODOS;
  });
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [newTodoText, setNewTodoText] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    document.title = `Todo App (${todos.length} tasks)`;
  }, [todos.length]);

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodoText.trim()) {
      const newTodo: TodoType = {
        id: Date.now(),
        text: newTodoText,
        completed: false,
      };
      setTodos([...todos, newTodo]);
      setNewTodoText("");
    }
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const completedCount = todos.filter((todo) => todo.completed).length;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Lifecycle Demo</h2>

      <Card>
        <TodoHeader
          title="📝 My Todo List"
          subtitle="With localStorage & useEffect!"
        />

        <form onSubmit={addTodo} style={{ marginBottom: "20px" }}>
          <div style={{ display: "flex", gap: "10px" }}>
            <input
              type="text"
              value={newTodoText}
              onChange={(e) => setNewTodoText(e.target.value)}
              placeholder="Enter a new task..."
              style={{
                flex: 1,
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                fontSize: "16px",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "10px 20px",
                background: "#28a745",
                color: "white",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontSize: "16px",
              }}
            >
              Add
            </button>
          </div>
        </form>

        <div style={{ marginBottom: "20px", textAlign: "center" }}>
          <button
            onClick={() => setFilter("all")}
            style={{
              padding: "8px 15px",
              margin: "0 5px",
              background: filter === "all" ? "#007bff" : "#e9ecef",
              color: filter === "all" ? "white" : "#000",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            All
          </button>
          <button
            onClick={() => setFilter("active")}
            style={{
              padding: "8px 15px",
              margin: "0 5px",
              background: filter === "active" ? "#007bff" : "#e9ecef",
              color: filter === "active" ? "white" : "#000",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Active
          </button>
          <button
            onClick={() => setFilter("completed")}
            style={{
              padding: "8px 15px",
              margin: "0 5px",
              background: filter === "completed" ? "#007bff" : "#e9ecef",
              color: filter === "completed" ? "white" : "#000",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Completed
          </button>
        </div>

        <div style={{ marginTop: "20px" }}>
          {filteredTodos.length === 0 ? (
            <div
              style={{ textAlign: "center", padding: "40px", color: "#999" }}
            >
              <p>No tasks to show!</p>
            </div>
          ) : (
            filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                text={todo.text}
                completed={todo.completed}
                onToggle={() => toggleTodo(todo.id)}
                onDelete={() => deleteTodo(todo.id)}
              />
            ))
          )}
        </div>

        <TodoFooter completedCount={completedCount} totalCount={todos.length} />
      </Card>
    </div>
  );
}
