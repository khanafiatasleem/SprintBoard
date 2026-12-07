
import { useEffect, useState } from "react";
import { Bell, CheckCheck } from "lucide-react";
import { api } from "../services/api";

export default function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const loadNotifications = async () => {
    try {
      const data = await api.getNotifications();
      setNotifications(data);
      setError("");
    } catch (err) {
      setError("Could not load notifications.");
    }
  };

  useEffect(() => {
    loadNotifications();
    const interval = setInterval(loadNotifications, 60000);
    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const markAsRead = async (id) => {
    try {
      await api.markNotificationRead(id);
      await loadNotifications();
    } catch (err) {
      setError("Could not update notification.");
    }
  };

  return (
    <div className="notification-wrapper">
      <button
        className="notification-bell"
        onClick={() => setOpen(!open)}
        title="Notifications"
      >
        <Bell size={21} />
        {unreadCount > 0 && (
          <span className="notification-count">{unreadCount}</span>
        )}
      </button>

      {open && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h3>Notifications</h3>
            <button onClick={loadNotifications}>Refresh</button>
          </div>

          {error && <p className="notification-error">{error}</p>}

          {notifications.length === 0 ? (
            <p className="notification-empty">
              You're all caught up!
            </p>
          ) : (
            notifications.map((notification) => (
              <div
                className={`notification-item ${
                  !notification.read ? "unread" : ""
                }`}
                key={notification.id}
              >
                <div>
                  <strong>{notification.notificationType.replace("_", " ")}</strong>
                  <p>{notification.message}</p>
                  {!notification.read && (
                    <button
                      className="mark-read-button"
                      onClick={() => markAsRead(notification.id)}
                    >
                      <CheckCheck size={14} /> Mark as read
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
