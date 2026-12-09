package com.grasp.repository;

import com.grasp.model.Subject;
import org.springframework.data.jdbc.repository.query.Modifying;
import org.springframework.data.jdbc.repository.query.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubjectRepository extends CrudRepository<Subject, Long> {
    
    @Query("SELECT * FROM subjects WHERE plan_id = :planId ORDER BY created_at ASC")
    List<Subject> findByPlanId(Long planId);
    
    @Modifying
    @Query("DELETE FROM subjects WHERE plan_id = :planId")
    void deleteByPlanId(Long planId);
}
