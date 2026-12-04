
package com.afia.sprintboard.repository;

import com.afia.sprintboard.entity.UserStory;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface UserStoryRepository extends JpaRepository<UserStory, Long> {

    List<UserStory> findByProjectId(Long projectId);
}
