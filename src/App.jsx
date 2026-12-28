
import { useState, useEffect } from "react";
import "./App.css";

const API = "http://localhost:5000/api/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch tasks from MongoDB
  async function fetchTasks() {
    try {
      setError("");
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error("Unable to fetch tasks");
      }

      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError("Could not connect to the server. Please check your backend.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add a new task
  async function addTask(e) {
    e.preventDefault();

    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      setError("");

      const response = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: title.trim(),
          priority
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add task");
      }

      setTasks(prev => [data, ...prev]);
      setTitle("");
      setPriority("Medium");
    } catch (err) {
      setError(err.message);
    }
  }

  // Mark task as completed or pending
  async function toggleTask(id, completed) {
    try {
      setError("");

      const response = await fetch(`${API}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ completed: !completed })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update task");
      }

      setTasks(prev =>
        prev.map(task => task._id === id ? data : task)
      );
    } catch (err) {
      setError(err.message);
    }
  }

  // Delete a task
  async function deleteTask(id) {
    try {
      setError("");

      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to delete task");
      }

      setTasks(prev => prev.filter(task => task._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === "All") return true;
    if (filter === "Pending") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true;
  });

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>TaskFlow.</h2>
        <p>STUDENT WORKSPACE</p>
        <div className="nav active">▦ &nbsp; My Tasks</div>
        <div className="nav">✓ &nbsp; Stay productive</div>
      </aside>

      <main className="main">
        <header>
          <div>
            <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>
            <h1>My Tasks</h1>
            <p className="subtitle">
              Plan your work. Stay on track. Get things done.
            </p>
          </div>
          <span className="profile">S</span>
        </header>

        <section className="stats">
          <div className="stat-card">
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div className="stat-card">
            <p>Pending</p>
            <h2>{tasks.filter(t => !t.completed).length}</h2>
          </div>

          <div className="stat-card">
            <p>Completed</p>
            <h2>{tasks.filter(t => t.completed).length}</h2>
          </div>
        </section>

        <section className="task-panel">
          <h2>Add a new task</h2>

          <form onSubmit={addTask} className="task-form">
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="What do you need to do?"
              required
            />

            <select
              value={priority}
              onChange={e => setPriority(e.target.value)}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button type="submit">+ Add Task</button>
          </form>
        </section>

        <section className="task-panel">
          <div className="task-heading">
            <h2>Your task list</h2>

            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
            >
              <option>All</option>
              <option>Pending</option>
              <option>Completed</option>
            </select>
          </div>

          {error && <p className="empty">{error}</p>}

          {loading ? (
            <p className="empty">Loading tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <p className="empty">
              No tasks found. Add a task to get started!
            </p>
          ) : (
            filteredTasks.map(task => (
              <div className="task-item" key={task._id}>
                <div className="task-info">
                  <button
                    className="check"
                    onClick={() => toggleTask(task._id, task.completed)}
                    aria-label="Toggle task status"
                  >
                    {task.completed ? "✓" : ""}
                  </button>

                  <div>
                    <h3 className={task.completed ? "done" : ""}>
                      {task.title}
                    </h3>

                    <span className={`priority ${(task.priority || "Medium").toLowerCase()}`}>
                      {task.priority} Priority
                    </span>

                    <span className="status">
                      {task.completed ? "Completed" : "Pending"}
                    </span>
                  </div>
                </div>

                <button
                  className="delete"
                  onClick={() => deleteTask(task._id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
