'use client';

import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, removeTask } from "../redux/todoslice";

function Todolist() {
  const [input, setInput] = useState("");
  const tasks = useSelector((state) => state.todo.tasks);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!input.trim()) {
      alert("Please enter a task before adding!");
      return;
    }
    dispatch(addTask(input.trim()));
    setInput("");
  };

  const handleRemove = (id) => {
    dispatch(removeTask(id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div
      style={{
        maxWidth: "500px",
        margin: "60px auto",
        padding: "30px",
        backgroundColor: "#f8f9fa",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontFamily: "Poppins, sans-serif",
        textAlign: "center",
      }}
    >
      <h2 style={{ color: "#007bff", marginBottom: "20px" }}>📝 To-Do List</h2>

      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          value={input}
          placeholder="Enter a new task..."
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            fontSize: "1rem",
          }}
        />
        <button
          onClick={handleAdd}
          style={{
            padding: "10px 16px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#28a745",
            color: "#fff",
            cursor: "pointer",
            fontSize: "1rem",
            transition: "0.3s",
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = "#218838")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#28a745")}
        >
          Add
        </button>
      </div>

      {tasks.length === 0 ? (
        <p style={{ color: "#777", fontStyle: "italic" }}>
          No tasks yet. Add one above!
        </p>
      ) : (
        <ul
          style={{
            listStyleType: "none",
            padding: 0,
            textAlign: "left",
          }}
        >
          {tasks.map((task) => (
            <li
              key={task.id}
              style={{
                backgroundColor: "#fff",
                padding: "10px 14px",
                margin: "8px 0",
                borderRadius: "8px",
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontSize: "1rem", color: "#333" }}>
                {task.text}
              </span>
              <button
                onClick={() => handleRemove(task.id)}
                style={{
                  padding: "5px 10px",
                  border: "none",
                  borderRadius: "4px",
                  backgroundColor: "#dc3545",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Todolist;