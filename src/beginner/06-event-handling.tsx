// 06 - Event Handling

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

export default function EventHandlingDemo() {
  const [todo1Completed, setTodo1Completed] = useState(false);
  const [todo2Completed, setTodo2Completed] = useState(true);
  const [todo3Completed, setTodo3Completed] = useState(false);
  const [todo1Visible, setTodo1Visible] = useState(true);
  const [todo2Visible, setTodo2Visible] = useState(true);
  const [todo3Visible, setTodo3Visible] = useState(true);

  const completedCount = [
    todo1Completed && todo1Visible,
    todo2Completed && todo2Visible,
    todo3Completed && todo3Visible,
  ].filter(Boolean).length;

  const totalCount = [todo1Visible, todo2Visible, todo3Visible].filter(
    Boolean,
  ).length;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Event Handling Demo</h2>

      <Card>
        <TodoHeader title="📝 My Todo List" subtitle="With Event Handlers!" />

        <div style={{ marginTop: "20px" }}>
          {todo1Visible && (
            <TodoItem
              text="Learn React Components"
              completed={todo1Completed}
              onToggle={() => setTodo1Completed(!todo1Completed)}
              onDelete={() => setTodo1Visible(false)}
            />
          )}
          {todo2Visible && (
            <TodoItem
              text="Understand Props"
              completed={todo2Completed}
              onToggle={() => setTodo2Completed(!todo2Completed)}
              onDelete={() => setTodo2Visible(false)}
            />
          )}
          {todo3Visible && (
            <TodoItem
              text="Build Todo App"
              completed={todo3Completed}
              onToggle={() => setTodo3Completed(!todo3Completed)}
              onDelete={() => setTodo3Visible(false)}
            />
          )}
        </div>

        <TodoFooter completedCount={completedCount} totalCount={totalCount} />
      </Card>
    </div>
  );
}
