
package com.afia.sprintboard.repository;

import com.afia.sprintboard.entity.UserStory;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface UserStoryRepository extends JpaRepository<UserStory, Long> {

    List<UserStory> findByProjectId(Long projectId);

    @Override
    @EntityGraph(attributePaths = {"project", "project.owner"})
    Optional<UserStory> findById(Long id);
}
