
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, BookOpen, X } from "lucide-react";
import { api } from "../services/api";

export default function UserStories() {
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState("");
  const [stories, setStories] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const emptyForm = {
    title: "",
    description: "",
    status: "TODO",
    priority: "MEDIUM",
  };

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (selectedProject) loadStories(selectedProject);
    else setStories([]);
  }, [selectedProject]);

  async function loadProjects() {
    try {
      const data = await api.getProjects();
      setProjects(data);
      if (data.length > 0) setSelectedProject(String(data[0].id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function loadStories(projectId) {
    try {
      setStories(await api.getStories(projectId));
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  }

  function openEdit(story) {
    setEditingId(story.id);
    setForm({
      title: story.title || "",
      description: story.description || "",
      status: story.status || "TODO",
      priority: story.priority || "MEDIUM",
    });
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editingId) {
        await api.updateStory(editingId, form);
      } else {
        await api.createStory(selectedProject, form);
      }
      setShowForm(false);
      await loadStories(selectedProject);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this user story and its tasks?")) return;
    try {
      await api.deleteStory(id);
      await loadStories(selectedProject);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="page-content">
      <div className="page-heading">
        <div>
          <h1>User Stories</h1>
          <p>Organize requirements and track what your team needs to deliver.</p>
        </div>
        <button
          className="primary-btn"
          onClick={openCreate}
          disabled={!selectedProject}
        >
          <Plus size={18} /> New Story
        </button>
      </div>

      <div className="filter-bar">
        <label htmlFor="project-filter">Select Project</label>
        <select
          id="project-filter"
          value={selectedProject}
          onChange={(e) => setSelectedProject(e.target.value)}
        >
          {projects.length === 0 && <option value="">No projects available</option>}
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
        <span>{stories.length} stories</span>
      </div>

      {error && <p className="error-message">{error}</p>}

      {stories.length === 0 ? (
        <div className="empty-state">
          <BookOpen size={38} />
          <h3>No user stories found</h3>
          <p>Create a user story for this project to get started.</p>
        </div>
      ) : (
        <div className="stories-list">
          {stories.map((story) => (
            <article className="story-card" key={story.id}>
              <div className="story-main">
                <div className="story-icon"><BookOpen size={20} /></div>
                <div className="story-info">
                  <h3>{story.title}</h3>
                  <p>{story.description || "No description provided."}</p>
                  <div className="story-tags">
                    <span className={`status-tag ${story.status?.toLowerCase()}`}>
                      {story.status?.replace("_", " ")}
                    </span>
                    <span className={`priority-tag ${story.priority?.toLowerCase()}`}>
                      {story.priority} priority
                    </span>
                  </div>
                </div>
              </div>
              <div className="story-actions">
                <button className="icon-btn" title="Edit story" onClick={() => openEdit(story)}>
                  <Pencil size={16} />
                </button>
                <button className="icon-btn danger" title="Delete story" onClick={() => handleDelete(story.id)}>
                  <Trash2 size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {showForm && (
        <div className="modal-backdrop">
          <form className="modal-card" onSubmit={handleSubmit}>
            <div className="modal-heading">
              <h2>{editingId ? "Edit User Story" : "Create User Story"}</h2>
              <button type="button" className="icon-btn" onClick={() => setShowForm(false)}>
                <X size={18} />
              </button>
            </div>

            <label>Story title</label>
            <input
              required
              maxLength={150}
              placeholder="Example: User login"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />

            <label>Description</label>
            <textarea
              maxLength={1000}
              placeholder="Describe what the user needs..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />

            <label>Status</label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option value="TODO">To Do</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="DONE">Done</option>
            </select>

            <label>Priority</label>
            <select
              value={form.priority}
              onChange={(e) => setForm({ ...form, priority: e.target.value })}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>

            <button className="primary-btn" type="submit">
              {editingId ? "Save Changes" : "Create Story"}
            </button>
          </form>
        </div>
      )}
    </main>
  );
}
