
package com.afia.sprintboard.controller;

import com.afia.sprintboard.entity.Project;
import com.afia.sprintboard.entity.UserStory;
import com.afia.sprintboard.entity.AppUser;
import com.afia.sprintboard.repository.AppUserRepository;
import com.afia.sprintboard.repository.ProjectRepository;
import com.afia.sprintboard.repository.UserStoryRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class UserStoryController {

    private final UserStoryRepository storyRepository;
    private final ProjectRepository projectRepository;
    private final AppUserRepository appUserRepository;

    public UserStoryController(UserStoryRepository storyRepository,
                               ProjectRepository projectRepository,
                               AppUserRepository appUserRepository) {
        this.storyRepository = storyRepository;
        this.projectRepository = projectRepository;
        this.appUserRepository = appUserRepository;
    }

    @GetMapping("/projects/{projectId}/stories")
    public List<UserStory> getStories(@PathVariable Long projectId,
                                      Authentication authentication) {
        findOwnedProject(projectId, getCurrentUser(authentication));
        return storyRepository.findByProjectId(projectId);
    }

    @PostMapping("/projects/{projectId}/stories")
    @ResponseStatus(HttpStatus.CREATED)
    public UserStory createStory(@PathVariable Long projectId,
                                 @RequestBody UserStory story,
                                 Authentication authentication) {
        Project project = findOwnedProject(projectId, getCurrentUser(authentication));

        story.setId(null);
        story.setProject(project);
        return storyRepository.save(story);
    }

    @GetMapping("/stories/{id}")
    public UserStory getStory(@PathVariable Long id,
                              Authentication authentication) {
        return findOwnedStory(id, getCurrentUser(authentication));
    }

    @PutMapping("/stories/{id}")
    public UserStory updateStory(@PathVariable Long id,
                                 @RequestBody UserStory updated,
                                 Authentication authentication) {
        UserStory story = findOwnedStory(id, getCurrentUser(authentication));

        story.setTitle(updated.getTitle());
        story.setDescription(updated.getDescription());
        story.setStatus(updated.getStatus());
        story.setPriority(updated.getPriority());

        return storyRepository.save(story);
    }

    @DeleteMapping("/stories/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteStory(@PathVariable Long id,
                            Authentication authentication) {
        UserStory story = findOwnedStory(id, getCurrentUser(authentication));
        storyRepository.delete(story);
    }

    private AppUser getCurrentUser(Authentication authentication) {
        return appUserRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "User not found"));
    }

    private Project findOwnedProject(Long id, AppUser owner) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Project not found"));
        if (project.getOwner() == null
                || !project.getOwner().getId().equals(owner.getId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found");
        }
        return project;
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
}
