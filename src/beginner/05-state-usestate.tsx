// 05 - State (useState)

import React, { useState } from "react";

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
}

export const TodoItem: React.FC<TodoItemProps> = ({
  text,
  completed,
  onToggle,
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
        cursor: "pointer",
      }}
      onClick={onToggle}
    >
      <input type="checkbox" checked={completed} readOnly />
      <span style={{ textDecoration: completed ? "line-through" : "none" }}>
        {text}
      </span>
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

interface TodoButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}

export const TodoButton: React.FC<TodoButtonProps> = ({
  onClick,
  children,
  variant = "primary",
}) => {
  const styles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: "#007bff",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "14px",
    },
    secondary: {
      backgroundColor: "#6c757d",
      color: "white",
      border: "none",
      padding: "10px 20px",
      borderRadius: "5px",
      cursor: "pointer",
      fontSize: "14px",
    },
  };

  return (
    <button style={styles[variant]} onClick={onClick}>
      {children}
    </button>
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

export default function StateDemo() {
  const [todo1Completed, setTodo1Completed] = useState(false);
  const [todo2Completed, setTodo2Completed] = useState(true);
  const [todo3Completed, setTodo3Completed] = useState(false);

  const completedCount = [
    todo1Completed,
    todo2Completed,
    todo3Completed,
  ].filter(Boolean).length;
  const totalCount = 3;

  const handleAddTodo = () => {
    alert("Add Todo clicked! (Will be functional with arrays)");
  };

  const handleMarkAllCompleted = () => {
    setTodo1Completed(true);
    setTodo2Completed(true);
    setTodo3Completed(true);
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>State Demo</h2>

      <Card>
        <TodoHeader title="📝 My Todo List" subtitle="Now with State!" />

        <div style={{ marginTop: "20px" }}>
          <TodoItem
            text="Learn React Components"
            completed={todo1Completed}
            onToggle={() => setTodo1Completed(!todo1Completed)}
          />
          <TodoItem
            text="Understand Props"
            completed={todo2Completed}
            onToggle={() => setTodo2Completed(!todo2Completed)}
          />
          <TodoItem
            text="Build Todo App"
            completed={todo3Completed}
            onToggle={() => setTodo3Completed(!todo3Completed)}
          />
        </div>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            gap: "10px",
            justifyContent: "center",
          }}
        >
          <TodoButton onClick={handleAddTodo} variant="primary">
            Add Todo
          </TodoButton>
          <TodoButton onClick={handleMarkAllCompleted} variant="secondary">
            Mark All Completed
          </TodoButton>
        </div>

        <TodoFooter completedCount={completedCount} totalCount={totalCount} />
      </Card>
    </div>
  );
}
