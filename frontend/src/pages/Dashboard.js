import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import taskService from "../services/taskService";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskFilters from "../components/TaskFilters";

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState("");
  const [sortOption, setSortOption] = useState("newest");

  useEffect(() => {
    loadTasks();
  }, [filterStatus, sortOption]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const taskList = await taskService.getTasks(
        filterStatus || undefined,
        sortOption,
      );
      setTasks(taskList);
      setShowForm(false);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const newTask = await taskService.createTask(taskData);
      setTasks([...tasks, newTask]);
      setShowForm(false);
      loadTasks();
      setError("");
    } catch (err) {
      setError(err.message || "Failed to create task");
    }
  };

  const handleUpdateTask = async (id, taskData) => {
    try {
      const updatedTask = await taskService.updateTask(id, taskData);
      setTasks(tasks.map((task) => (task._id === id ? updatedTask : task)));
      setEditingTask(null);
      setShowForm(false);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to update task");
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await taskService.deleteTask(id);
      setTasks(tasks.filter((task) => task._id !== id));
      setShowForm(false);
      setError("");
    } catch (err) {
      setError(err.message || "Failed to delete task");
    }
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setShowForm(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Task Manager</h1>
          <p style={styles.welcome}>Welcome, {currentUser?.name}</p>
        </div>
        <button onClick={logout} style={styles.logoutButton}>
          Logout
        </button>
      </div>

      <div style={styles.content}>
        <div style={styles.sidebar}>
          <TaskFilters
            filterStatus={filterStatus}
            sortOption={sortOption}
            onFilterChange={setFilterStatus}
            onSortChange={setSortOption}
          />
          <button
            onClick={() => {
              setEditingTask(null);
              setShowForm(!showForm);
            }}
            style={styles.addButton}
          >
            {showForm ? "Cancel" : "Add New Task"}
          </button>
        </div>

        <div style={styles.main}>
          {error && <div style={styles.error}>{error}</div>}

          {showForm && (
            <TaskForm
              task={editingTask}
              onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
              onDelete={handleDeleteTask}
            />
          )}

          {loading ? (
            <div style={styles.loading}>Loading tasks...</div>
          ) : (
            <TaskList
              tasks={tasks}
              onEdit={handleEditClick}
              onDelete={handleDeleteTask}
              setShowForm={setShowForm}
            />
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    padding: "20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    marginBottom: "20px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
  },
  title: {
    margin: 0,
    color: "#333",
  },
  welcome: {
    margin: "5px 0 0 0",
    color: "#666",
    fontSize: "14px",
  },
  logoutButton: {
    padding: "10px 20px",
    backgroundColor: "#dc3545",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "14px",
  },
  content: {
    display: "flex",
    gap: "20px",
  },
  sidebar: {
    width: "250px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  main: {
    flex: 1,
  },
  addButton: {
    padding: "12px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  },
  error: {
    backgroundColor: "#fee",
    color: "#c33",
    padding: "15px",
    borderRadius: "4px",
    marginBottom: "20px",
  },
  loading: {
    textAlign: "center",
    padding: "40px",
    color: "#666",
  },
};

export default Dashboard;
