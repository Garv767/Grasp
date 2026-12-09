package com.grasp.repository;

import com.grasp.model.StudyPlan;
import org.springframework.data.jdbc.repository.query.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudyPlanRepository extends CrudRepository<StudyPlan, Long> {
    
    @Query("SELECT * FROM study_plans WHERE user_id = :userId ORDER BY created_at DESC")
    List<StudyPlan> findByUserId(Long userId);
    
    @Query("SELECT * FROM study_plans WHERE id = :planId AND user_id = :userId")
    Optional<StudyPlan> findByIdAndUserId(Long planId, Long userId);
}
