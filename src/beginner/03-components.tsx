// 03 - Components

import React, { Component } from "react";

export const TodoHeader = () => {
  return (
    <header style={{ textAlign: "center", marginBottom: "30px" }}>
      <h1>📝 Todo App</h1>
      <p>Stay organized and productive</p>
    </header>
  );
};

export const TodoList = () => {
  return (
    <div>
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
        <input type="checkbox" checked={false} readOnly />
        <span>Learn React Components</span>
      </div>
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
        <input type="checkbox" checked={true} readOnly />
        <span style={{ textDecoration: "line-through" }}>Understand Props</span>
      </div>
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
        <input type="checkbox" checked={false} readOnly />
        <span>Build Todo App</span>
      </div>
    </div>
  );
};

const TodoFooter = () => {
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

export function TodoAppFunction() {
  return (
    <div>
      <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
        Function Component
      </h3>
      <div
        style={{
          border: "2px solid #007bff",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <TodoHeader />
        <div style={{ marginTop: "20px" }}>
          <TodoList />
        </div>
        <TodoFooter />
      </div>
    </div>
  );
}

export class TodoAppClass extends Component {
  render() {
    return (
      <div>
        <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
          Class Component
        </h3>
        <div
          style={{
            border: "2px solid #28a745",
            padding: "20px",
            borderRadius: "8px",
          }}
        >
          <TodoHeader />
          <div style={{ marginTop: "20px" }}>
            <TodoList />
          </div>
          <TodoFooter />
        </div>
      </div>
    );
  }
}

export function FunctionalEmptyComponent() {
  return (
    <div>
      <h3 style={{ textAlign: "center", marginBottom: "10px" }}>
        Empty State Component
      </h3>
      <div
        style={{
          border: "2px solid #6c757d",
          padding: "20px",
          borderRadius: "8px",
        }}
      >
        <TodoHeader />
        <div
          style={{
            marginTop: "20px",
            padding: "40px",
            textAlign: "center",
            color: "#999",
            border: "2px dashed #ddd",
            borderRadius: "8px",
          }}
        >
          <p style={{ fontSize: "18px", margin: 0 }}>No todos yet!</p>
          <p style={{ fontSize: "14px", marginTop: "10px" }}>
            Add your first task to get started
          </p>
        </div>
        <TodoFooter />
      </div>
    </div>
  );
}

// Default Demo
export default function ComponentsDemo() {
  return (
    <div style={{ padding: "20px", maxWidth: "1600px", margin: "0 auto" }}>
      <h2>Components Demo</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "20px",
        }}
      >
        <TodoAppFunction />
        <TodoAppClass />
        <FunctionalEmptyComponent />
      </div>
    </div>
  );
}
