
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, ListTodo, X } from "lucide-react";
import { api } from "../services/api";

export default function Tasks() {
  const [projects, setProjects] = useState([]);
  const [stories, setStories] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const emptyForm = {
    title: "",
    description: "",
    status: "TODO",
    priority: "MEDIUM",
    assignedTo: "",
    dueDate: "",
    storyId: "",
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (selectedProject) loadProjectTasks(selectedProject);
  }, [selectedProject]);

  async function loadProjects() {
    try {
      const data = await api.getProjects();
      setProjects(data);
      if (data.length) setSelectedProject(String(data[0].id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadProjectTasks(projectId) {
    try {
      const projectStories = await api.getStories(projectId);
      setStories(projectStories);

      const taskGroups = await Promise.all(
        projectStories.map(async (story) => {
          const storyTasks = await api.getTasks(story.id);
          return storyTasks.map((task) => ({
            ...task,
            storyTitle: story.title,
            storyId: story.id,
          }));
        })
      );

      setTasks(taskGroups.flat());
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  function openCreate() {
    setEditingId(null);
    setForm({
      ...emptyForm,
      storyId: stories.length ? String(stories[0].id) : "",
    });
    setShowForm(true);
  }

  function openEdit(task) {
    setEditingId(task.id);
    setForm({
      title: task.title || "",
      description: task.description || "",
      status: task.status || "TODO",
      priority: task.priority || "MEDIUM",
      assignedTo: task.assignedTo || "",
      dueDate: task.dueDate || "",
      storyId: String(task.storyId),
    });
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const payload = {
        title: form.title,
        description: form.description,
        status: form.status,
        priority: form.priority,
        assignedTo: form.assignedTo,
        dueDate: form.dueDate || null,
      };

      if (editingId) {
        await api.updateTask(editingId, payload);
      } else {
        await api.createTask(Number(form.storyId), payload);
      }

      setShowForm(false);
      await loadProjectTasks(selectedProject);
    } catch (err) {
      setError(err.message);
    }
  }

  async function changeStatus(task, status) {
    try {
      await api.updateTask(task.id, {
        title: task.title,
        description: task.description,
        status,
        priority: task.priority,
        assignedTo: task.assignedTo,
        dueDate: task.dueDate,
      });
      await loadProjectTasks(selectedProject);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await api.deleteTask(id);
      await loadProjectTasks(selectedProject);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page-content">
      <div className="page-heading">
        <div>
          <h1>Tasks</h1>
          <p>Manage assignments and monitor your team's progress.</p>
        </div>
        <button
          className="primary-btn"
          onClick={openCreate}
          disabled={!stories.length}
        >
          <Plus size={18} /> New Task
        </button>
      </div>

      <div className="filter-bar">
        <label htmlFor="task-project-filter">Select Project</label>
        <select
          id="task-project-filter"
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
        >
          {projects.length === 0 && <option value="">No projects available</option>}
          {projects.map((project) => (
            <option key={project.id} value={project.id}>{project.name}</option>
          ))}
        </select>
        <span>{tasks.length} tasks</span>
      </div>

      {error && <p className="error-message">{error}</p>}

      {tasks.length === 0 ? (
        <div className="empty-state">
          <ListTodo size={38} />
          <h3>No tasks found</h3>
          <p>Create a user story first, then add tasks to it.</p>
        </div>
      ) : (
        <div className="tasks-table-wrap">
          <table className="tasks-table">
            <thead>
              <tr>
                <th>Task</th>
                <th>User Story</th>
                <th>Assignee</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Due Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <strong>{task.title}</strong>
                    <small>{task.description || "No description"}</small>
                  </td>
                  <td>{task.storyTitle}</td>
                  <td>{task.assignedTo || "Unassigned"}</td>
                  <td>
                    <span className={`priority-tag ${task.priority?.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>
                    <select
                      className="status-select"
                      value={task.status}
                      onChange={(e) => changeStatus(task, e.target.value)}
                    >
                      <option value="TODO">To Do</option>
                      <option value="IN_PROGRESS">In Progress</option>
                      <option value="DONE">Done</option>
                    </select>
                  </td>
                  <td>{task.dueDate || "—"}</td>
                  <td>
                    <div className="task-actions">
                      <button className="icon-btn" title="Edit task" onClick={() => openEdit(task)}>
                        <Pencil size={15} />
                      </button>
                      <button className="icon-btn danger" title="Delete task" onClick={() => handleDelete(task.id)}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div className="modal-backdrop">
          <form className="modal-card" onSubmit={handleSubmit}>
            <div className="modal-heading">
              <h2>{editingId ? "Edit Task" : "Create Task"}</h2>
              <button type="button" className="icon-btn" onClick={() => setShowForm(false)}>
                <X size={18} />
              </button>
            </div>

            <label>Task title</label>
            <input
              required
              maxLength={150}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Enter task title"
            />

            <label>Description</label>
            <textarea
              maxLength={1000}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the task"
            />

            <label>User Story</label>
            <select
              required
              value={form.storyId}
              onChange={(e) => setForm({ ...form, storyId: e.target.value })}
            >
              {stories.map((story) => (
                <option key={story.id} value={story.id}>{story.title}</option>
              ))}
            </select>

            <label>Assigned to</label>
            <input
              maxLength={100}
              value={form.assignedTo}
              onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
              placeholder="Team member name"
            />

            <label>Priority</label>
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>

            <label>Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="TODO">To Do</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="DONE">Done</option>
            </select>

            <label>Due date</label>
            <input
              type="date"
              value={form.dueDate}
              onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            />

            <button className="primary-btn" type="submit">
              {editingId ? "Save Changes" : "Create Task"}
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
