
package com.afia.sprintboard.controller;

import com.afia.sprintboard.entity.Project;
import com.afia.sprintboard.entity.AppUser;
import com.afia.sprintboard.repository.AppUserRepository;
import com.afia.sprintboard.repository.ProjectRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import org.springframework.security.core.Authentication;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "http://localhost:5173")
public class ProjectController {

    private final ProjectRepository projectRepository;
    private final AppUserRepository appUserRepository;

    public ProjectController(ProjectRepository projectRepository,
                             AppUserRepository appUserRepository) {
        this.projectRepository = projectRepository;
        this.appUserRepository = appUserRepository;
    }

    @GetMapping
    public List<Project> getAllProjects(Authentication authentication) {
        AppUser owner = getCurrentUser(authentication);
        return projectRepository.findByOwnerId(owner.getId());
    }

    @GetMapping("/{id}")
    public Project getProjectById(@PathVariable Long id,
                                  Authentication authentication) {
        return findOwnedProject(id, getCurrentUser(authentication));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Project createProject(@Valid @RequestBody Project project,
                                 Authentication authentication) {
        project.setId(null);
        project.setOwner(getCurrentUser(authentication));
        return projectRepository.save(project);
    }

    @PutMapping("/{id}")
    public Project updateProject(@PathVariable Long id,
                                 @Valid @RequestBody Project updatedProject,
                                 Authentication authentication) {
        Project project = findOwnedProject(id, getCurrentUser(authentication));

        project.setName(updatedProject.getName());
        project.setDescription(updatedProject.getDescription());
        project.setStatus(updatedProject.getStatus());

        return projectRepository.save(project);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteProject(@PathVariable Long id,
                              Authentication authentication) {
        Project project = findOwnedProject(id, getCurrentUser(authentication));
        projectRepository.delete(project);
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

        if (project.getOwner() == null || !project.getOwner().getId().equals(owner.getId())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found");
        }
        return project;
    }
}
