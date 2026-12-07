
package com.afia.sprintboard.controller;

import com.afia.sprintboard.entity.Task;
import com.afia.sprintboard.entity.UserStory;
import com.afia.sprintboard.entity.Project;
import com.afia.sprintboard.entity.AppUser;
import com.afia.sprintboard.repository.AppUserRepository;
import com.afia.sprintboard.repository.TaskRepository;
import com.afia.sprintboard.repository.UserStoryRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {

    private final TaskRepository taskRepository;
    private final UserStoryRepository storyRepository;
    private final AppUserRepository appUserRepository;

    public TaskController(TaskRepository taskRepository,
                          UserStoryRepository storyRepository,
                          AppUserRepository appUserRepository) {
        this.taskRepository = taskRepository;
        this.storyRepository = storyRepository;
        this.appUserRepository = appUserRepository;
    }

    @GetMapping("/stories/{storyId}/tasks")
    public List<Task> getTasks(@PathVariable Long storyId,
                               Authentication authentication) {
        findOwnedStory(storyId, getCurrentUser(authentication));
        return taskRepository.findByUserStoryId(storyId);
    }

    @PostMapping("/stories/{storyId}/tasks")
    @ResponseStatus(HttpStatus.CREATED)
    public Task createTask(@PathVariable Long storyId,
                           @RequestBody Task task,
                           Authentication authentication) {
        UserStory story = findOwnedStory(storyId, getCurrentUser(authentication));

        task.setId(null);
        task.setUserStory(story);
        return taskRepository.save(task);
    }

    @GetMapping("/tasks/{id}")
    public Task getTask(@PathVariable Long id,
                        Authentication authentication) {
        return findOwnedTask(id, getCurrentUser(authentication));
    }

    @PutMapping("/tasks/{id}")
    public Task updateTask(@PathVariable Long id,
                           @RequestBody Task updated,
                           Authentication authentication) {
        Task task = findOwnedTask(id, getCurrentUser(authentication));

        task.setTitle(updated.getTitle());
        task.setDescription(updated.getDescription());
        task.setStatus(updated.getStatus());
        task.setPriority(updated.getPriority());
        task.setAssignedTo(updated.getAssignedTo());
        task.setDueDate(updated.getDueDate());

        return taskRepository.save(task);
    }

    @DeleteMapping("/tasks/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteTask(@PathVariable Long id,
                           Authentication authentication) {
        Task task = findOwnedTask(id, getCurrentUser(authentication));
        taskRepository.delete(task);
    }

    private AppUser getCurrentUser(Authentication authentication) {
        return appUserRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "User not found"));
    }

    private UserStory findOwnedStory(Long id, AppUser owner) {
        UserStory story = storyRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Story not found"));
        Project project = story.getProject();
        if (project.getOwner() == null
                || !project.getOwner().getId().equals(owner.getId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Story not found");
        }
        return story;
    }

    private Task findOwnedTask(Long id, AppUser owner) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Task not found"));
        Project project = task.getUserStory().getProject();
        if (project.getOwner() == null
                || !project.getOwner().getId().equals(owner.getId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found");
        }
        return task;
    }
}
