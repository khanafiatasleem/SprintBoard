
package com.afia.sprintboard.controller;

import com.afia.sprintboard.entity.Task;
import com.afia.sprintboard.entity.UserStory;
import com.afia.sprintboard.repository.TaskRepository;
import com.afia.sprintboard.repository.UserStoryRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class TaskController {

    private final TaskRepository taskRepository;
    private final UserStoryRepository storyRepository;

    public TaskController(TaskRepository taskRepository,
                          UserStoryRepository storyRepository) {
        this.taskRepository = taskRepository;
        this.storyRepository = storyRepository;
    }

    @GetMapping("/stories/{storyId}/tasks")
    public List<Task> getTasks(@PathVariable Long storyId) {
        if (!storyRepository.existsById(storyId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Story not found");
        }
        return taskRepository.findByUserStoryId(storyId);
    }

    @PostMapping("/stories/{storyId}/tasks")
    @ResponseStatus(HttpStatus.CREATED)
    public Task createTask(@PathVariable Long storyId,
                           @RequestBody Task task) {
        UserStory story = storyRepository.findById(storyId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Story not found"));

        task.setId(null);
        task.setUserStory(story);
        return taskRepository.save(task);
    }

    @GetMapping("/tasks/{id}")
    public Task getTask(@PathVariable Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Task not found"));
    }

    @PutMapping("/tasks/{id}")
    public Task updateTask(@PathVariable Long id,
                           @RequestBody Task updated) {
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Task not found"));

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
    public void deleteTask(@PathVariable Long id) {
        if (!taskRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Task not found");
        }
        taskRepository.deleteById(id);
    }
}
