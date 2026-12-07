
package com.afia.sprintboard.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(
    name = "notifications",
    uniqueConstraints = @UniqueConstraint(
        columnNames = {"task_id", "notification_type"}
    )
)
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "task_id", nullable = false)
    private Long taskId;

    @Column(name = "notification_type", nullable = false)
    private String notificationType;

    @Column(nullable = false, length = 500)
    private String message;

    @Column(nullable = false)
    private boolean read = false;

    private LocalDateTime createdAt;

    @PrePersist
    public void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public Long getTaskId() { return taskId; }
    public String getNotificationType() { return notificationType; }
    public String getMessage() { return message; }
    public boolean isRead() { return read; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public void setTaskId(Long taskId) { this.taskId = taskId; }
    public void setNotificationType(String type) { this.notificationType = type; }
    public void setMessage(String message) { this.message = message; }
    public void setRead(boolean read) { this.read = read; }
}
