import React, { useState } from "react";
import { useAuth } from "../context/useAuth";
import { users } from "../data/users";
import "./Admin.css";

export default function Admin() {
  const { logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    assignedTo: "",
    dueDate: "",
    category: "",
    description: "",
    priority: "medium"
  });

  const employees = users.filter(user => user.role === "employee");

  const handleCreateTask = (e) => {
    e.preventDefault();
    
    const task = {
      id: Date.now(),
      ...newTask,
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    setTasks([...tasks, task]);
    setNewTask({
      title: "",
      assignedTo: "",
      dueDate: "",
      category: "",
      description: "",
      priority: "medium"
    });
    setShowTaskForm(false);
  };

  const handleInputChange = (e) => {
    setNewTask({
      ...newTask,
      [e.target.name]: e.target.value
    });
  };

  const getEmployeeStats = (employeeName) => {
    const employeeTasks = tasks.filter(task => task.assignedTo === employeeName);
    const total = employeeTasks.length;
    const completed = employeeTasks.filter(task => task.status === "Completed").length;
    const pending = employeeTasks.filter(task => task.status === "Pending").length;
    return { total, completed, pending };
  };

  const getOverallStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === "Completed").length;
    const pending = tasks.filter(task => task.status === "Pending").length;
    return { total, completed, pending };
  };

  const stats = getOverallStats();

  return (
    <div className="admin-page">
      {/* HEADER */}
      <div className="admin-header">
        <div className="header-content">
          <h1>Admin Dashboard 🎯</h1>
          <p>Manage tasks and monitor team performance</p>
        </div>
        <button className="logout-btn" onClick={logout}>
          <span className="logout-icon">🚪</span>
          Log Out
        </button>
      </div>

      {/* STATS OVERVIEW */}
      <div className="stats-overview">
        <div className="stat-card total-tasks">
          <div className="stat-icon">📋</div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Tasks</p>
          </div>
        </div>
        <div className="stat-card completed-tasks">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <h3>{stats.completed}</h3>
            <p>Completed</p>
          </div>
        </div>
        <div className="stat-card pending-tasks">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{stats.pending}</h3>
            <p>Pending</p>
          </div>
        </div>
        <div className="stat-card team-members">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>{employees.length}</h3>
            <p>Team Members</p>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="admin-content">
        {/* TASK CREATION */}
        <div className="task-creation-section">
          <div className="section-header">
            <h2>Task Management</h2>
            <button 
              className="create-task-btn"
              onClick={() => setShowTaskForm(!showTaskForm)}
            >
              <span className="btn-icon">➕</span>
              {showTaskForm ? "Cancel" : "Create New Task"}
            </button>
          </div>

          {showTaskForm && (
            <div className="task-form-card">
              <h3>Create New Task</h3>
              <form className="task-form" onSubmit={handleCreateTask}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Task Title</label>
                    <input
                      type="text"
                      name="title"
                      placeholder="Enter task title"
                      value={newTask.title}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Assign To</label>
                    <select
                      name="assignedTo"
                      value={newTask.assignedTo}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Employee</option>
                      {employees.map(emp => (
                        <option key={emp.id} value={emp.name}>
                          {emp.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Due Date</label>
                    <input
                      type="date"
                      name="dueDate"
                      value={newTask.dueDate}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Category</label>
                    <input
                      type="text"
                      name="category"
                      placeholder="e.g., Development, Design, Testing"
                      value={newTask.category}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Priority</label>
                    <select
                      name="priority"
                      value={newTask.priority}
                      onChange={handleInputChange}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    placeholder="Enter task description..."
                    value={newTask.description}
                    onChange={handleInputChange}
                    rows="4"
                  />
                </div>

                <button type="submit" className="submit-btn">
                  <span className="btn-icon">🚀</span>
                  Create Task
                </button>
              </form>
            </div>
          )}
        </div>

        {/* TASK OVERVIEW */}
        <div className="task-overview-section">
          <h2>Team Task Overview</h2>
          <div className="overview-table">
            <table>
              <thead>
                <tr>
                  <th>Employee Name</th>
                  <th>Total Tasks</th>
                  <th>Completed</th>
                  <th>Pending</th>
                  <th>Progress</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {employees.map(employee => {
                  const empStats = getEmployeeStats(employee.name);
                  const progressPercentage = empStats.total > 0 
                    ? Math.round((empStats.completed / empStats.total) * 100) 
                    : 0;
                  
                  return (
                    <tr key={employee.id}>
                      <td>
                        <div className="employee-cell">
                          <div className="employee-avatar">
                            {employee.name.charAt(0).toUpperCase()}
                          </div>
                          <span>{employee.name}</span>
                        </div>
                      </td>
                      <td>
                        <span className="task-count total">{empStats.total}</span>
                      </td>
                      <td>
                        <span className="task-count completed">{empStats.completed}</span>
                      </td>
                      <td>
                        <span className="task-count pending">{empStats.pending}</span>
                      </td>
                      <td>
                        <div className="progress-cell">
                          <div className="mini-progress-bar">
                            <div 
                              className="mini-progress-fill"
                              style={{ width: `${progressPercentage}%` }}
                            ></div>
                          </div>
                          <span className="progress-text">{progressPercentage}%</span>
                        </div>
                      </td>
                      <td>
                        <span className={`status-indicator ${empStats.pending === 0 && empStats.total > 0 ? 'all-complete' : empStats.total === 0 ? 'no-tasks' : 'working'}`}>
                          {empStats.pending === 0 && empStats.total > 0 ? '✅ All Done' : 
                           empStats.total === 0 ? '📝 No Tasks' : '🔄 Working'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* RECENT TASKS */}
        {tasks.length > 0 && (
          <div className="recent-tasks-section">
            <h2>Recent Tasks</h2>
            <div className="tasks-grid">
              {tasks.slice(-6).reverse().map(task => (
                <div key={task.id} className={`task-card priority-${task.priority}`}>
                  <div className="task-header">
                    <h4>{task.title}</h4>
                    <span className={`priority-badge ${task.priority}`}>
                      {task.priority}
                    </span>
                  </div>
                  <div className="task-details">
                    <p><strong>Assigned to:</strong> {task.assignedTo}</p>
                    <p><strong>Category:</strong> {task.category}</p>
                    <p><strong>Due:</strong> {task.dueDate}</p>
                  </div>
                  <div className="task-footer">
                    <span className={`status-badge ${task.status.toLowerCase()}`}>
                      {task.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* EMPTY STATE */}
        {tasks.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <h3>No tasks created yet</h3>
            <p>Start by creating your first task to assign to team members</p>
          </div>
        )}
      </div>
    </div>
  );
}