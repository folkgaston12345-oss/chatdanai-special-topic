import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; // อย่าลืมสร้างไฟล์ App.css แล้วเอา CSS ที่ให้ไว้ก่อนหน้าไปใส่นะครับ

// const API_URL = "http://localhost:5000/tasks";

const API_URL = "https://chatdanai-special-topic.onrender.com/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error("ไม่สามารถดึงข้อมูลได้:", err);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    try {
      const res = await axios.post(API_URL, { text: input });
      setTasks([res.data, ...tasks]);
      setInput("");
    } catch (err) {
      console.error("Add failed:", err);
    }
  };

  const toggleTask = async (id) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`);
      setTasks(tasks.map(t => t._id === id ? res.data : t));
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>My Tasks</h1>
        <p className="subtitle">{new Date().toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      </header>

      <form className="input-group" onSubmit={addTask}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit" className="add-btn">Add Task</button>
      </form>

      <div className="task-list-container">
        {tasks.length > 0 ? (
          <ul className="task-list">
            {tasks.map((task) => (
              <li key={task._id} className="task-item">
                <div 
                  className={`task-content ${task.completed ? 'completed' : ''}`}
                  onClick={() => toggleTask(task._id)}
                >
                  <div className="checkbox">
                    {task.completed && <span className="check-mark">✓</span>}
                  </div>
                  <span className="task-text">{task.text}</span>
                </div>
                <button 
                  className="delete-btn" 
                  onClick={() => deleteTask(task._id)}
                  title="Remove task"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="empty-state">
            <p>All clear! No pending tasks.</p>
          </div>
        )}
      </div>

      {tasks.length > 0 && (
        <footer className="stats">
          Total: {tasks.length} | Done: {tasks.filter(t => t.completed).length}
        </footer>
      )}
    </div>
  );
}

export default App;