
package com.afia.sprintboard;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@SpringBootApplication
@EnableScheduling
public class SprintboardApplication {

    public static void main(String[] args) {
        SpringApplication.run(SprintboardApplication.class, args);
    }
}
