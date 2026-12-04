
package com.afia.sprintboard.repository;

import com.afia.sprintboard.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProjectRepository extends JpaRepository<Project, Long> {
}
