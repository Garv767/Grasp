package com.grasp.controller;

import com.grasp.dto.CreateStudyPlanRequest;
import com.grasp.dto.UpdateStudyPlanRequest;
import com.grasp.model.StudyPlan;
import com.grasp.service.StudyPlanService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/plans")
public class StudyPlanController {

    private final StudyPlanService studyPlanService;

    public StudyPlanController(StudyPlanService studyPlanService) {
        this.studyPlanService = studyPlanService;
    }

    @PostMapping
    public ResponseEntity<StudyPlan> createStudyPlan(@Valid @RequestBody CreateStudyPlanRequest request) {
        StudyPlan plan = studyPlanService.createStudyPlan(request);
        return ResponseEntity.ok(plan);
    }

    @GetMapping
    public ResponseEntity<List<StudyPlan>> getUserStudyPlans() {
        List<StudyPlan> plans = studyPlanService.getUserStudyPlans();
        return ResponseEntity.ok(plans);
    }

    @GetMapping("/{planId}")
    public ResponseEntity<StudyPlan> getStudyPlan(@PathVariable Long planId) {
        StudyPlan plan = studyPlanService.getStudyPlan(planId);
        return ResponseEntity.ok(plan);
    }

    @PutMapping("/{planId}")
    public ResponseEntity<StudyPlan> updateStudyPlan(
            @PathVariable Long planId, 
            @Valid @RequestBody UpdateStudyPlanRequest request) {
        StudyPlan plan = studyPlanService.updateStudyPlan(planId, request);
        return ResponseEntity.ok(plan);
    }

    @DeleteMapping("/{planId}")
    public ResponseEntity<Void> deleteStudyPlan(@PathVariable Long planId) {
        studyPlanService.deleteStudyPlan(planId);
        return ResponseEntity.ok().build();
    }
}
