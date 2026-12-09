package com.grasp.service;

import com.grasp.dto.CreateStudyPlanRequest;
import com.grasp.dto.UpdateStudyPlanRequest;
import com.grasp.model.StudyPlan;
import com.grasp.model.Subject;
import com.grasp.repository.StudyPlanRepository;
import com.grasp.repository.SubjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudyPlanService {

    private final StudyPlanRepository studyPlanRepository;
    private final SubjectRepository subjectRepository;
    private final AuthContextService authContextService;

    public StudyPlanService(StudyPlanRepository studyPlanRepository, 
                           SubjectRepository subjectRepository,
                           AuthContextService authContextService) {
        this.studyPlanRepository = studyPlanRepository;
        this.subjectRepository = subjectRepository;
        this.authContextService = authContextService;
    }

    @Transactional
    public StudyPlan createStudyPlan(CreateStudyPlanRequest request) {
        Long userId = authContextService.getCurrentUserId();
        
        StudyPlan plan = new StudyPlan();
        plan.setUserId(userId);
        plan.setTitle(request.getTitle());
        plan.setDescription(request.getDescription());
        plan.setDeadline(request.getDeadline());
        plan.setStatus(StudyPlan.StudyPlanStatus.ACTIVE);
        plan.setCreatedAt(LocalDateTime.now());
        plan.setUpdatedAt(LocalDateTime.now());
        
        StudyPlan savedPlan = studyPlanRepository.save(plan);
        
        // Create subjects
        List<Subject> subjects = request.getSubjects().stream()
            .map(subjectRequest -> {
                Subject subject = new Subject();
                subject.setPlanId(savedPlan.getId());
                subject.setName(subjectRequest.getName());
                subject.setDifficultyLevel(subjectRequest.getDifficultyLevel());
                subject.setTimeAllocationMinutes(subjectRequest.getTimeAllocationMinutes());
                subject.setCurrentProgressPercent(0.0);
                subject.setCreatedAt(LocalDateTime.now());
                subject.setUpdatedAt(LocalDateTime.now());
                return subject;
            })
            .collect(Collectors.toList());
        
        List<Subject> savedSubjects = subjectRepository.saveAll(subjects);
        savedPlan.setSubjects(savedSubjects);
        
        return savedPlan;
    }

    public List<StudyPlan> getUserStudyPlans() {
        Long userId = authContextService.getCurrentUserId();
        return studyPlanRepository.findByUserId(userId);
    }

    public StudyPlan getStudyPlan(Long planId) {
        Long userId = authContextService.getCurrentUserId();
        return studyPlanRepository.findByIdAndUserId(planId, userId)
            .orElseThrow(() -> new RuntimeException("Study plan not found"));
    }

    @Transactional
    public StudyPlan updateStudyPlan(Long planId, UpdateStudyPlanRequest request) {
        Long userId = authContextService.getCurrentUserId();
        StudyPlan plan = studyPlanRepository.findByIdAndUserId(planId, userId)
            .orElseThrow(() -> new RuntimeException("Study plan not found"));
        
        if (request.getTitle() != null) {
            plan.setTitle(request.getTitle());
        }
        if (request.getDescription() != null) {
            plan.setDescription(request.getDescription());
        }
        if (request.getDeadline() != null) {
            plan.setDeadline(request.getDeadline());
        }
        
        plan.setUpdatedAt(LocalDateTime.now());
        StudyPlan savedPlan = studyPlanRepository.save(plan);
        
        // Update subjects if provided
        if (request.getSubjects() != null) {
            for (UpdateStudyPlanRequest.SubjectUpdateRequest subjectUpdate : request.getSubjects()) {
                if (subjectUpdate.getId() != null) {
                    Subject subject = subjectRepository.findById(subjectUpdate.getId())
                        .orElseThrow(() -> new RuntimeException("Subject not found"));
                    
                    if (subjectUpdate.getName() != null) {
                        subject.setName(subjectUpdate.getName());
                    }
                    if (subjectUpdate.getTimeAllocationMinutes() != null) {
                        subject.setTimeAllocationMinutes(subjectUpdate.getTimeAllocationMinutes());
                    }
                    
                    subject.setUpdatedAt(LocalDateTime.now());
                    subjectRepository.save(subject);
                }
            }
        }
        
        // Reload with subjects
        List<Subject> subjects = subjectRepository.findByPlanId(planId);
        savedPlan.setSubjects(subjects);
        
        return savedPlan;
    }

    @Transactional
    public void deleteStudyPlan(Long planId) {
        Long userId = authContextService.getCurrentUserId();
        StudyPlan plan = studyPlanRepository.findByIdAndUserId(planId, userId)
            .orElseThrow(() -> new RuntimeException("Study plan not found"));
        
        // Delete subjects first
        subjectRepository.deleteByPlanId(planId);
        
        // Delete plan
        studyPlanRepository.delete(plan);
    }
}
