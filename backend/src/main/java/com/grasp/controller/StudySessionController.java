package com.grasp.controller;

import com.grasp.dto.LogStudySessionRequest;
import com.grasp.model.StudySession;
import com.grasp.service.StudySessionService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sessions")
public class StudySessionController {

    private final StudySessionService studySessionService;

    public StudySessionController(StudySessionService studySessionService) {
        this.studySessionService = studySessionService;
    }

    @PostMapping
    public ResponseEntity<StudySession> logStudySession(@Valid @RequestBody LogStudySessionRequest request) {
        StudySession session = studySessionService.logStudySession(request);
        return ResponseEntity.ok(session);
    }

    @GetMapping("/plan/{planId}")
    public ResponseEntity<List<StudySession>> getSessionsByPlan(@PathVariable Long planId) {
        List<StudySession> sessions = studySessionService.getSessionsByPlan(planId);
        return ResponseEntity.ok(sessions);
    }

    @GetMapping("/subject/{subjectId}")
    public ResponseEntity<List<StudySession>> getSessionsBySubject(@PathVariable Long subjectId) {
        List<StudySession> sessions = studySessionService.getSessionsBySubject(subjectId);
        return ResponseEntity.ok(sessions);
    }
}
