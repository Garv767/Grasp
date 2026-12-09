package com.grasp.service;

import com.grasp.dto.LogStudySessionRequest;
import com.grasp.model.StudySession;
import com.grasp.model.Subject;
import com.grasp.repository.StudySessionRepository;
import com.grasp.repository.SubjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

@Service
public class StudySessionService {

    private final StudySessionRepository studySessionRepository;
    private final SubjectRepository subjectRepository;
    private final AuthContextService authContextService;

    public StudySessionService(StudySessionRepository studySessionRepository,
                              SubjectRepository subjectRepository,
                              AuthContextService authContextService) {
        this.studySessionRepository = studySessionRepository;
        this.subjectRepository = subjectRepository;
        this.authContextService = authContextService;
    }

    @Transactional
    public StudySession logStudySession(LogStudySessionRequest request) {
        Long userId = authContextService.getCurrentUserId();
        
        // Verify subject belongs to user's plan
        Subject subject = subjectRepository.findById(request.getSubjectId())
            .orElseThrow(() -> new RuntimeException("Subject not found"));
        
        StudySession session = new StudySession();
        session.setUserId(userId);
        session.setPlanId(request.getPlanId());
        session.setSubjectId(request.getSubjectId());
        session.setDurationMinutes(request.getDurationMinutes());
        session.setCompletionPercent(request.getCompletionPercent());
        session.setPerformanceScore(request.getPerformanceScore());
        session.setNotes(request.getNotes());
        session.setCreatedAt(LocalDateTime.now());
        
        StudySession savedSession = studySessionRepository.save(session);
        
        // Update subject progress
        updateSubjectProgress(subject, request.getCompletionPercent());
        
        return savedSession;
    }

    private void updateSubjectProgress(Subject subject, Double completionPercent) {
        // Calculate new progress based on completion
        Double currentProgress = subject.getCurrentProgressPercent();
        Double newProgress = Math.min(100.0, currentProgress + (completionPercent * 0.1)); // 10% of completion adds to progress
        
        subject.setCurrentProgressPercent(newProgress);
        subject.setUpdatedAt(LocalDateTime.now());
        subjectRepository.save(subject);
    }

    public java.util.List<StudySession> getSessionsByPlan(Long planId) {
        Long userId = authContextService.getCurrentUserId();
        return studySessionRepository.findByPlanIdAndUserId(planId, userId);
    }

    public java.util.List<StudySession> getSessionsBySubject(Long subjectId) {
        Long userId = authContextService.getCurrentUserId();
        return studySessionRepository.findBySubjectIdAndUserId(subjectId, userId);
    }
}
