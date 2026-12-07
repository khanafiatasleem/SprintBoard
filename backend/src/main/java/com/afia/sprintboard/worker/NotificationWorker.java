
package com.afia.sprintboard.worker;

import com.afia.sprintboard.service.NotificationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class NotificationWorker {

    private static final Logger logger =
            LoggerFactory.getLogger(NotificationWorker.class);

    private final NotificationService notificationService;

    public NotificationWorker(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @Scheduled(fixedDelay = 60000)
    public void processDueTaskNotifications() {

        int maxAttempts = 3;

        for (int attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                int count = notificationService.generateDueTaskNotifications();

                if (count > 0) {
                    logger.info("Background worker created {} notifications.", count);
                }

                return;

            } catch (Exception exception) {
                logger.error(
                    "Notification processing failed. Attempt {}/{}",
                    attempt,
                    maxAttempts,
                    exception
                );

                if (attempt < maxAttempts) {
                    try {
                        Thread.sleep(2000);
                    } catch (InterruptedException interruptedException) {
                        Thread.currentThread().interrupt();
                        logger.error("Notification retry interrupted.");
                        return;
                    }
                }
            }
        }

        logger.error("Notification processing failed after all retry attempts.");
    }
}
