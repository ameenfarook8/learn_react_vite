// 04 - Props

import React from "react";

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
  text?: string;
  completed?: boolean;
}

export const TodoItem: React.FC<TodoItemProps> = ({
  text = "Sample task",
  completed = false,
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
      <input type="checkbox" checked={completed} readOnly />
      <span style={{ textDecoration: completed ? "line-through" : "none" }}>
        {text}
      </span>
    </div>
  );
};

export const TodoFooter: React.FC = () => {
  return (
    <footer
      style={{
        textAlign: "center",
        marginTop: "30px",
        paddingTop: "20px",
        borderTop: "1px solid #ddd",
      }}
    >
      <p style={{ color: "#666", fontSize: "14px" }}>© 2026 Todo App</p>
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
  title?: string;
}

export const Card: React.FC<CardProps> = ({ children, title }) => {
  return (
    <div
      style={{
        border: "2px solid #007bff",
        borderRadius: "8px",
        padding: "20px",
        margin: "10px 0",
      }}
    >
      {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
      {children}
    </div>
  );
};

export default function PropsDemo() {
  const handleAddClick = () => {
    alert("Add Todo clicked! (Will be functional with state)");
  };

  const handleMarkAllClick = () => {
    alert("Mark All Completed clicked! (Will be functional with state)");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Props Demo</h2>

      <Card>
        <TodoHeader title="📝 My Todo List" subtitle="Powered by Props!" />

        <div style={{ marginTop: "20px" }}>
          <TodoItem text="Learn React Components" completed={false} />
          <TodoItem text="Understand Props" completed={true} />
          <TodoItem text="Build Todo App" completed={false} />
        </div>

        <div
          style={{
            marginTop: "20px",
            display: "flex",
            gap: "10px",
            justifyContent: "center",
          }}
        >
          <TodoButton onClick={handleAddClick} variant="primary">
            Add Todo
          </TodoButton>
          <TodoButton onClick={handleMarkAllClick} variant="secondary">
            Mark All Completed
          </TodoButton>
        </div>

        <TodoFooter />
      </Card>
    </div>
  );
}
