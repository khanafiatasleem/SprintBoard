
package com.afia.sprintboard.repository;

import com.afia.sprintboard.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    boolean existsByTaskIdAndNotificationType(
        Long taskId, String notificationType
    );

    List<Notification> findAllByOrderByCreatedAtDesc();
}
