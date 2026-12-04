
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  FolderKanban,
  BookOpen,
  ListTodo,
  Sparkles,
  LogOut,
} from "lucide-react";

import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import UserStories from "./pages/UserStories";
import Tasks from "./pages/Tasks";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotificationBell from "./components/NotificationBell";

import { useAuth } from "./context/AuthContext";
import "./App.css";

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Sparkles size={21} />
        </div>
        <div>
          <h2>SprintBoard</h2>
          <span>Project workspace</span>
        </div>
      </div>

      <p className="nav-label">WORKSPACE</p>

      <nav className="side-nav">
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>

        <NavLink to="/projects" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <FolderKanban size={18} /> Projects
        </NavLink>

        <NavLink to="/stories" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <BookOpen size={18} /> User Stories
        </NavLink>

        <NavLink to="/tasks" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
          <ListTodo size={18} /> Tasks
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-user">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <strong>{user?.name}</strong>
            <span>{user?.email}</span>
          </div>
        </div>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={17} /> Logout
        </button>

        <span>Plan. Track. Collaborate.</span>
        <strong>SPRINTBOARD</strong>
      </div>
    </aside>
  );
}

function Workspace() {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-content">
        <header className="workspace-topbar">
          <span>Workspace</span>
          <NotificationBell />
        </header>

        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/stories" element={<UserStories />} />
          <Route path="/tasks" element={<Tasks />} />
        </Routes>
      </div>
    </div>
  );
}

function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/dashboard" replace /> : <Login />}
        />

        <Route
          path="/register"
          element={user ? <Navigate to="/dashboard" replace /> : <Register />}
        />

        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Workspace />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
