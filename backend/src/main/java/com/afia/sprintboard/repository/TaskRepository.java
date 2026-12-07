
package com.afia.sprintboard.repository;

import com.afia.sprintboard.entity.Task;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByUserStoryId(Long userStoryId);

    @Override
    @EntityGraph(attributePaths = {"userStory.project", "userStory.project.owner"})
    Optional<Task> findById(Long id);
}
