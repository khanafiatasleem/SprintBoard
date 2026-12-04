
import { useEffect, useState } from "react";
import {
  FolderKanban,
  BookOpen,
  ListTodo,
  CheckCircle2,
  Clock3,
  ArrowUpRight,
  Activity,
} from "lucide-react";
import { api } from "../services/api";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [stories, setStories] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      setLoading(true);
      setError("");

      const projectData = await api.getProjects();

      const storyGroups = await Promise.all(
        projectData.map(async (project) => {
          const projectStories = await api.getStories(project.id);
          return projectStories.map((story) => ({
            ...story,
            projectId: project.id,
            projectName: project.name,
          }));
        })
      );

      const allStories = storyGroups.flat();

      const taskGroups = await Promise.all(
        allStories.map(async (story) => {
          const storyTasks = await api.getTasks(story.id);
          return storyTasks.map((task) => ({
            ...task,
            storyTitle: story.title,
            projectId: story.projectId,
            projectName: story.projectName,
          }));
        })
      );

      setProjects(projectData);
      setStories(allStories);
      setTasks(taskGroups.flat());
    } catch (err) {
      setError(err.message || "Could not load dashboard data.");
    } finally {
      setLoading(false);
    }
  }

  const completedTasks = tasks.filter(
    (task) => task.status === "DONE"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "IN_PROGRESS"
  ).length;

  const todoTasks = tasks.filter(
    (task) => task.status === "TODO"
  ).length;

  const completionRate = tasks.length
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  const recentTasks = [...tasks]
    .sort((a, b) => {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    })
    .slice(0, 5);

  function projectProgress(projectId) {
    const projectTasks = tasks.filter(
      (task) => task.projectId === projectId
    );

    if (!projectTasks.length) return 0;

    const done = projectTasks.filter(
      (task) => task.status === "DONE"
    ).length;

    return Math.round((done / projectTasks.length) * 100);
  }

  if (loading) {
    return (
      <main className="page-content">
        <h1>Dashboard</h1>
        <p>Loading your workspace...</p>
      </main>
    );
  }

  return (
    <main className="page-content dashboard-page">
      <div className="dashboard-heading">
        <div>
          <span className="eyebrow">WORKSPACE OVERVIEW</span>
          <h1>Welcome to SprintBoard</h1>
          <p>Here's what's happening across your projects today.</p>
        </div>
        <button className="refresh-btn" onClick={loadDashboard}>
          <Activity size={16} /> Refresh data
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      <section className="stats-grid">
        <StatCard
          title="Total Projects"
          value={projects.length}
          icon={<FolderKanban />}
          color="purple"
          subtitle="Your workspace projects"
        />
        <StatCard
          title="User Stories"
          value={stories.length}
          icon={<BookOpen />}
          color="blue"
          subtitle="Across all projects"
        />
        <StatCard
          title="Total Tasks"
          value={tasks.length}
          icon={<ListTodo />}
          color="orange"
          subtitle="Tasks created"
        />
        <StatCard
          title="Completed Tasks"
          value={completedTasks}
          icon={<CheckCircle2 />}
          color="green"
          subtitle={`${completionRate}% overall completion`}
        />
      </section>

      <section className="dashboard-lower">
        <div className="dashboard-panel project-progress-panel">
          <div className="panel-heading">
            <div>
              <h2>Project Progress</h2>
              <p>Completion across your projects</p>
            </div>
            <FolderKanban size={20} />
          </div>

          {projects.length === 0 ? (
            <div className="dashboard-empty">
              No projects yet. Create your first project to get started.
            </div>
          ) : (
            <div className="progress-list">
              {projects.map((project) => {
                const progress = projectProgress(project.id);
                const projectStoryCount = stories.filter(
                  (story) => story.projectId === project.id
                ).length;

                const projectTaskCount = tasks.filter(
                  (task) => task.projectId === project.id
                ).length;

                return (
                  <div className="progress-item" key={project.id}>
                    <div className="progress-title">
                      <div>
                        <strong>{project.name}</strong>
                        <span>
                          {projectStoryCount} stories · {projectTaskCount} tasks
                        </span>
                      </div>
                      <strong>{progress}%</strong>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="dashboard-panel task-summary-panel">
          <div className="panel-heading">
            <div>
              <h2>Task Overview</h2>
              <p>Current task distribution</p>
            </div>
            <Activity size={20} />
          </div>

          <div className="task-summary">
            <SummaryRow label="To Do" count={todoTasks} color="purple" />
            <SummaryRow label="In Progress" count={inProgressTasks} color="orange" />
            <SummaryRow label="Completed" count={completedTasks} color="green" />
          </div>

          <div className="completion-box">
            <div>
              <span>Overall completion</span>
              <strong>{completionRate}%</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="dashboard-panel recent-panel">
        <div className="panel-heading">
          <div>
            <h2>Recent Tasks</h2>
            <p>Your latest task activity</p>
          </div>
          <Clock3 size={20} />
        </div>

        {recentTasks.length === 0 ? (
          <div className="dashboard-empty">
            No tasks available yet. Add tasks to your user stories.
          </div>
        ) : (
          <div className="recent-task-list">
            {recentTasks.map((task) => (
              <div className="recent-task" key={task.id}>
                <div className="recent-task-icon">
                  <ListTodo size={18} />
                </div>
                <div className="recent-task-info">
                  <strong>{task.title}</strong>
                  <span>{task.projectName} · {task.storyTitle}</span>
                </div>
                <span className={`status-tag ${task.status?.toLowerCase()}`}>
                  {task.status?.replace("_", " ")}
                </span>
                <span className="recent-assignee">
                  {task.assignedTo || "Unassigned"}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="dashboard-footer">
        <span>SPRINTBOARD</span>
        <span>Plan. Track. Collaborate. Deliver.</span>
      </div>
    </main>
  );
}

function StatCard({ title, value, icon, color, subtitle }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <span className="stat-title">{title}</span>
      <strong className="stat-value">{value}</strong>
      <span className="stat-subtitle">{subtitle}</span>
    </div>
  );
}

function SummaryRow({ label, count, color }) {
  return (
    <div className="summary-row">
      <div>
        <span className={`summary-dot ${color}`} />
        <span>{label}</span>
      </div>
      <strong>{count}</strong>
    </div>
  );
}
