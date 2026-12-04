
package com.afia.sprintboard.service;

import com.afia.sprintboard.entity.Notification;
import com.afia.sprintboard.entity.Task;
import com.afia.sprintboard.repository.NotificationRepository;
import com.afia.sprintboard.repository.TaskRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;

@Service
public class NotificationService {

    private final TaskRepository taskRepository;
    private final NotificationRepository notificationRepository;

    public NotificationService(
            TaskRepository taskRepository,
            NotificationRepository notificationRepository) {
        this.taskRepository = taskRepository;
        this.notificationRepository = notificationRepository;
    }

    @Transactional
    public int generateDueTaskNotifications() {
        int created = 0;

        for (Task task : taskRepository.findAll()) {
            if (task.getDueDate() == null
                    || "DONE".equalsIgnoreCase(task.getStatus())) {
                continue;
            }

            LocalDate today = LocalDate.now();
            String type;
            String message;

            if (task.getDueDate().isBefore(today)) {
                type = "OVERDUE";
                message = "Task overdue: " + task.getTitle();
            } else if (task.getDueDate().isEqual(today)) {
                type = "DUE_TODAY";
                message = "Task due today: " + task.getTitle();
            } else {
                continue;
            }

            if (!notificationRepository.existsByTaskIdAndNotificationType(
                    task.getId(), type)) {

                Notification notification = new Notification();
                notification.setTaskId(task.getId());
                notification.setNotificationType(type);
                notification.setMessage(message);

                notificationRepository.save(notification);
                created++;
            }
        }

        return created;
    }
}
