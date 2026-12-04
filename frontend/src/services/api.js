
const API_BASE_URL = "http://localhost:8080/api";


async function request(endpoint, options = {}) {
  const token = localStorage.getItem("sprintboard_token");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || `Request failed: ${response.status}`);
  }

  if (response.status === 204) return null;
  return response.json();
}


export const api = {
  // Projects
  getProjects: () => request("/projects"),
  getProject: (id) => request(`/projects/${id}`),
  createProject: (data) =>
    request("/projects", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateProject: (id, data) =>
    request(`/projects/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deleteProject: (id) =>
    request(`/projects/${id}`, { method: "DELETE" }),
  register: (data) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  }),

login: (data) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  }),
  getNotifications: () => request("/notifications"),

markNotificationRead: (id) =>
  request(`/notifications/${id}/read`, {
    method: "PATCH",
  }),

  // User stories
  getStories: (projectId) =>
    request(`/projects/${projectId}/stories`),
  createStory: (projectId, data) =>
    request(`/projects/${projectId}/stories`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateStory: (id, data) =>
    request(`/stories/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deleteStory: (id) =>
    request(`/stories/${id}`, { method: "DELETE" }),

  // Tasks
  getTasks: (storyId) => request(`/stories/${storyId}/tasks`),
  createTask: (storyId, data) =>
    request(`/stories/${storyId}/tasks`, {
      method: "POST",
      body: JSON.stringify(data),
    }),
  updateTask: (id, data) =>
    request(`/tasks/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    }),
  deleteTask: (id) =>
    request(`/tasks/${id}`, { method: "DELETE" }),
  register: (data) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  }),

login: (data) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify(data),
  }),

getNotifications: () => request("/notifications"),

markNotificationRead: (id) =>
  request(`/notifications/${id}/read`, {
    method: "PATCH",
  }),
};
