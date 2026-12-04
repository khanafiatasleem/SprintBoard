
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, FolderKanban, X } from "lucide-react";
import { api } from "../services/api";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", description: "", status: "ACTIVE" });
  const [error, setError] = useState("");

  async function loadProjects() {
    try {
      setProjects(await api.getProjects());
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm({ name: "", description: "", status: "ACTIVE" });
    setShowForm(true);
  }

  function openEdit(project) {
    setEditingId(project.id);
    setForm({
      name: project.name,
      description: project.description || "",
      status: project.status || "ACTIVE",
    });
    setShowForm(true);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (editingId) {
        await api.updateProject(editingId, form);
      } else {
        await api.createProject(form);
      }
      setShowForm(false);
      await loadProjects();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this project and its related stories and tasks?")) return;
    try {
      await api.deleteProject(id);
      await loadProjects();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page-content">
      <div className="page-heading">
        <div>
          <h1>Projects</h1>
          <p>Manage and organize all your team projects.</p>
        </div>
        <button className="primary-btn" onClick={openCreate}>
          <Plus size={18} /> New Project
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {projects.length === 0 ? (
        <div className="empty-state">
          <FolderKanban size={36} />
          <h3>No projects yet</h3>
          <p>Create your first project to get started.</p>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-card-top">
                <div className="project-icon"><FolderKanban size={22} /></div>
                <span className="status-badge">{project.status}</span>
              </div>
              <h3>{project.name}</h3>
              <p>{project.description || "No description added."}</p>
              <div className="project-card-footer">
                <span>Project #{project.id}</span>
                <div>
                  <button className="icon-btn" title="Edit" onClick={() => openEdit(project)}>
                    <Pencil size={16} />
                  </button>
                  <button className="icon-btn danger" title="Delete" onClick={() => handleDelete(project.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {showForm && (
        <div className="modal-backdrop">
          <form className="modal-card" onSubmit={handleSubmit}>
            <div className="modal-heading">
              <h2>{editingId ? "Edit Project" : "Create Project"}</h2>
              <button type="button" className="icon-btn" onClick={() => setShowForm(false)}>
                <X size={18} />
              </button>
            </div>
            <label>Project name</label>
            <input
              required
              maxLength={120}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter project name"
            />
            <label>Description</label>
            <textarea
              maxLength={1000}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="What is this project about?"
            />
            <label>Status</label>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="ACTIVE">Active</option>
              <option value="COMPLETED">Completed</option>
              <option value="ON_HOLD">On Hold</option>
            </select>
            <button className="primary-btn" type="submit">
              {editingId ? "Save Changes" : "Create Project"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
