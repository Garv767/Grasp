package com.grasp.repository;

import com.grasp.model.StudySession;
import org.springframework.data.jdbc.repository.query.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudySessionRepository extends CrudRepository<StudySession, Long> {
    
    @Query("SELECT * FROM study_sessions WHERE plan_id = :planId AND user_id = :userId ORDER BY created_at DESC")
    List<StudySession> findByPlanIdAndUserId(Long planId, Long userId);
    
    @Query("SELECT * FROM study_sessions WHERE subject_id = :subjectId AND user_id = :userId ORDER BY created_at DESC")
    List<StudySession> findBySubjectIdAndUserId(Long subjectId, Long userId);
}
