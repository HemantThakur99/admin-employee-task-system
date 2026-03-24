import Navbar from "../components/Navbar";
import { useAuth } from "../context/useAuth";
import { useState } from "react";
import "./Employee.css";

const Employee = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState(user.tasks || []);

  const toggleTaskCompletion = (index) => {
    const updatedTasks = [...tasks];
    if (updatedTasks[index].status === "Completed") {
      updatedTasks[index].status = "Pending";
    } else {
      updatedTasks[index].status = "Completed";
    }
    setTasks(updatedTasks);
  };

  const getTaskStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === "Completed").length;
    const pending = tasks.filter(task => task.status === "Pending").length;
    return { total, completed, pending };
  };

  const stats = getTaskStats();

  return (
    <>
      <Navbar title="Employee Dashboard" />

      <div className="employee-container">
        {/* Welcome Section */}
        <div className="welcome-section">
          <div className="welcome-content">
            <h1>Welcome back, {user.name}! 👋</h1>
            <p>Here's your task overview for today</p>
          </div>
          <div className="user-avatar">
            <div className="avatar-circle">
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card total">
            <div className="stat-icon">📋</div>
            <div className="stat-content">
              <h3>{stats.total}</h3>
              <p>Total Tasks</p>
            </div>
          </div>
          <div className="stat-card completed">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <h3>{stats.completed}</h3>
              <p>Completed</p>
            </div>
          </div>
          <div className="stat-card pending">
            <div className="stat-icon">⏳</div>
            <div className="stat-content">
              <h3>{stats.pending}</h3>
              <p>Pending</p>
            </div>
          </div>
        </div>

        {/* Task Progress Bar */}
        <div className="progress-section">
          <h3>Overall Progress</h3>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${stats.total > 0 ? (stats.completed / stats.total) * 100 : 0}%` }}
            ></div>
          </div>
          <p className="progress-text">
            {stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0}% Complete
          </p>
        </div>

        {/* Tasks Section */}
        <div className="tasks-section">
          <h2>Your Tasks</h2>
          
          <div className="task-filters">
            <button className="filter-btn active">All Tasks</button>
            <button className="filter-btn">Pending</button>
            <button className="filter-btn">Completed</button>
          </div>

          <div className="task-grid">
            {tasks.map((task, index) => (
              <div key={index} className={`task-card ${task.status.toLowerCase()}`}>
                <div className="task-header">
                  <div className="task-checkbox-wrapper">
                    <input
                      type="checkbox"
                      className="task-checkbox"
                      checked={task.status === "Completed"}
                      onChange={() => toggleTaskCompletion(index)}
                    />
                    <label className="checkbox-label"></label>
                  </div>
                  <div className="task-priority">
                    {task.status === "Completed" ? "✅" : "⏳"}
                  </div>
                </div>
                
                <div className="task-content">
                  <h4 className={`task-title ${task.status === "Completed" ? "completed" : ""}`}>
                    {task.title}
                  </h4>
                  <div className="task-meta">
                    <span className={`status-badge ${task.status.toLowerCase()}`}>
                      {task.status}
                    </span>
                  </div>
                </div>

                {task.status === "Completed" && (
                  <div className="completion-badge">
                    🎉 Well done!
                  </div>
                )}
              </div>
            ))}
          </div>

          {tasks.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>No tasks assigned yet</h3>
              <p>Your tasks will appear here once assigned by admin</p>
            </div>
          )}
        </div>

        {/* Motivational Quote */}
        <div className="motivation-section">
          <div className="quote-card">
            <h3>💡 Daily Motivation</h3>
            <p>"The secret of getting ahead is getting started."</p>
            <span className="quote-author">- Mark Twain</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Employee;