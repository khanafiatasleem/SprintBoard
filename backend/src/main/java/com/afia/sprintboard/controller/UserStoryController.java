
package com.afia.sprintboard.controller;

import com.afia.sprintboard.entity.Project;
import com.afia.sprintboard.entity.UserStory;
import com.afia.sprintboard.repository.ProjectRepository;
import com.afia.sprintboard.repository.UserStoryRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class UserStoryController {

    private final UserStoryRepository storyRepository;
    private final ProjectRepository projectRepository;

    public UserStoryController(UserStoryRepository storyRepository,
                               ProjectRepository projectRepository) {
        this.storyRepository = storyRepository;
        this.projectRepository = projectRepository;
    }

    @GetMapping("/projects/{projectId}/stories")
    public List<UserStory> getStories(@PathVariable Long projectId) {
        if (!projectRepository.existsById(projectId)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found");
        }
        return storyRepository.findByProjectId(projectId);
    }

    @PostMapping("/projects/{projectId}/stories")
    @ResponseStatus(HttpStatus.CREATED)
    public UserStory createStory(@PathVariable Long projectId,
                                 @RequestBody UserStory story) {
        Project project = projectRepository.findById(projectId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Project not found"));

        story.setId(null);
        story.setProject(project);
        return storyRepository.save(story);
    }

    @GetMapping("/stories/{id}")
    public UserStory getStory(@PathVariable Long id) {
        return storyRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Story not found"));
    }

    @PutMapping("/stories/{id}")
    public UserStory updateStory(@PathVariable Long id,
                                 @RequestBody UserStory updated) {
        UserStory story = storyRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Story not found"));

        story.setTitle(updated.getTitle());
        story.setDescription(updated.getDescription());
        story.setStatus(updated.getStatus());
        story.setPriority(updated.getPriority());

        return storyRepository.save(story);
    }

    @DeleteMapping("/stories/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteStory(@PathVariable Long id) {
        if (!storyRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Story not found");
        }
        storyRepository.deleteById(id);
    }
}
