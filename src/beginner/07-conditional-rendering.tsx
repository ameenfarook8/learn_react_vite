// 07 - Conditional Rendering

import React, { useState } from "react";

// Basic if-else with ternary
export function LoginStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>Login Status (Ternary Operator)</h3>
      {isLoggedIn ? (
        <div>
          <p style={{ color: "green" }}>✅ Welcome back!</p>
          <button
            onClick={() => setIsLoggedIn(false)}
            style={{ padding: "10px" }}
          >
            Logout
          </button>
        </div>
      ) : (
        <div>
          <p style={{ color: "red" }}>❌ Please log in</p>
          <button
            onClick={() => setIsLoggedIn(true)}
            style={{ padding: "10px" }}
          >
            Login
          </button>
        </div>
      )}
    </div>
  );
}

// Logical AND operator
export function Notifications() {
  const [notifications, setNotifications] = useState(3);

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>Notifications (Logical AND)</h3>
      <div>
        <span style={{ fontSize: "24px" }}>🔔</span>
        {notifications > 0 && (
          <span
            style={{
              background: "red",
              color: "white",
              borderRadius: "50%",
              padding: "2px 8px",
              marginLeft: "5px",
              fontSize: "12px",
            }}
          >
            {notifications}
          </span>
        )}
      </div>
      {notifications > 0 && (
        <p style={{ color: "#007bff" }}>
          You have {notifications} new notifications!
        </p>
      )}
      <button
        onClick={() => setNotifications(notifications + 1)}
        style={{ margin: "5px", padding: "8px" }}
      >
        Add Notification
      </button>
      <button
        onClick={() => setNotifications(0)}
        style={{ margin: "5px", padding: "8px" }}
      >
        Clear All
      </button>
    </div>
  );
}

// Multiple conditions
export function UserRole() {
  const [role, setRole] = useState<"admin" | "user" | "guest">("guest");

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>User Role (Multiple Conditions)</h3>
      <div>
        <button
          onClick={() => setRole("admin")}
          style={{ margin: "5px", padding: "8px" }}
        >
          Set Admin
        </button>
        <button
          onClick={() => setRole("user")}
          style={{ margin: "5px", padding: "8px" }}
        >
          Set User
        </button>
        <button
          onClick={() => setRole("guest")}
          style={{ margin: "5px", padding: "8px" }}
        >
          Set Guest
        </button>
      </div>
      <div
        style={{
          marginTop: "15px",
          padding: "15px",
          borderRadius: "4px",
          background: "#f8f9fa",
        }}
      >
        {role === "admin" ? (
          <div>
            <h4 style={{ color: "#dc3545" }}>👑 Admin Dashboard</h4>
            <p>Full access to all features</p>
          </div>
        ) : role === "user" ? (
          <div>
            <h4 style={{ color: "#007bff" }}>👤 User Dashboard</h4>
            <p>Standard user access</p>
          </div>
        ) : (
          <div>
            <h4 style={{ color: "#6c757d" }}>👁️ Guest View</h4>
            <p>Limited access - please log in</p>
          </div>
        )}
      </div>
    </div>
  );
}

// Element variables
export function LoadingState() {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<{ message: string; items: number } | null>(
    null,
  );

  const fetchData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setData({ message: "Data loaded successfully!", items: 42 });
      setIsLoading(false);
    }, 2000);
  };

  let content;
  if (isLoading) {
    content = <p>⏳ Loading...</p>;
  } else if (data) {
    content = (
      <div style={{ color: "green" }}>
        <p>✅ {data.message}</p>
        <p>Items: {data.items}</p>
      </div>
    );
  } else {
    content = <p>No data yet. Click the button to load.</p>;
  }

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>Loading State (Element Variables)</h3>
      {content}
      <button
        onClick={fetchData}
        disabled={isLoading}
        style={{
          padding: "10px 20px",
          marginTop: "10px",
          cursor: isLoading ? "not-allowed" : "pointer",
          opacity: isLoading ? 0.6 : 1,
        }}
      >
        {isLoading ? "Loading..." : "Fetch Data"}
      </button>
    </div>
  );
}

// Status indicators
export function UserStatus() {
  const [status, setStatus] = useState<"online" | "away" | "offline">("online");

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <h3>User Status</h3>
      <div>
        <button
          onClick={() => setStatus("online")}
          style={{ margin: "5px", padding: "8px" }}
        >
          Online
        </button>
        <button
          onClick={() => setStatus("away")}
          style={{ margin: "5px", padding: "8px" }}
        >
          Away
        </button>
        <button
          onClick={() => setStatus("offline")}
          style={{ margin: "5px", padding: "8px" }}
        >
          Offline
        </button>
      </div>
      <div style={{ marginTop: "15px", fontSize: "18px" }}>
        {status === "online" && <span>🟢 Online</span>}
        {status === "away" && <span>🟡 Away</span>}
        {status === "offline" && <span>🔴 Offline</span>}
      </div>
    </div>
  );
}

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

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  visible: boolean;
  setCompleted: React.Dispatch<React.SetStateAction<boolean>>;
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ConditionalRenderingDemo() {
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [todo1Completed, setTodo1Completed] = useState(false);
  const [todo2Completed, setTodo2Completed] = useState(true);
  const [todo3Completed, setTodo3Completed] = useState(false);
  const [todo1Visible, setTodo1Visible] = useState(true);
  const [todo2Visible, setTodo2Visible] = useState(true);
  const [todo3Visible, setTodo3Visible] = useState(true);

  const todos: Todo[] = [
    {
      id: 1,
      text: "Learn React Components",
      completed: todo1Completed,
      visible: todo1Visible,
      setCompleted: setTodo1Completed,
      setVisible: setTodo1Visible,
    },
    {
      id: 2,
      text: "Understand Props",
      completed: todo2Completed,
      visible: todo2Visible,
      setCompleted: setTodo2Completed,
      setVisible: setTodo2Visible,
    },
    {
      id: 3,
      text: "Build Todo App",
      completed: todo3Completed,
      visible: todo3Visible,
      setCompleted: setTodo3Completed,
      setVisible: setTodo3Visible,
    },
  ];

  const visibleTodos = todos.filter((todo) => todo.visible);
  const filteredTodos = visibleTodos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const completedCount = visibleTodos.filter((todo) => todo.completed).length;
  const totalCount = visibleTodos.length;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Conditional Rendering Demo</h2>

      <Card>
        <TodoHeader title="📝 My Todo List" subtitle="With Filters!" />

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
                onToggle={() => todo.setCompleted(!todo.completed)}
                onDelete={() => todo.setVisible(false)}
              />
            ))
          )}
        </div>

        <TodoFooter completedCount={completedCount} totalCount={totalCount} />
      </Card>
    </div>
  );
}
