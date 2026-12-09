package com.grasp.dto;

import com.grasp.model.Subject;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.util.List;

public class CreateStudyPlanRequest {
    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title must not exceed 255 characters")
    private String title;
    
    private String description;
    
    private LocalDate deadline;
    
    @NotNull(message = "Subjects are required")
    @Size(min = 1, message = "At least one subject is required")
    @Valid
    private List<SubjectRequest> subjects;

    public CreateStudyPlanRequest() {}

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDate getDeadline() {
        return deadline;
    }

    public void setDeadline(LocalDate deadline) {
        this.deadline = deadline;
    }

    public List<SubjectRequest> getSubjects() {
        return subjects;
    }

    public void setSubjects(List<SubjectRequest> subjects) {
        this.subjects = subjects;
    }

    public static class SubjectRequest {
        @NotBlank(message = "Subject name is required")
        private String name;
        
        @NotNull(message = "Difficulty level is required")
        private Subject.DifficultyLevel difficultyLevel;
        
        @NotNull(message = "Time allocation is required")
        private Integer timeAllocationMinutes;

        public SubjectRequest() {}

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public Subject.DifficultyLevel getDifficultyLevel() {
            return difficultyLevel;
        }

        public void setDifficultyLevel(Subject.DifficultyLevel difficultyLevel) {
            this.difficultyLevel = difficultyLevel;
        }

        public Integer getTimeAllocationMinutes() {
            return timeAllocationMinutes;
        }

        public void setTimeAllocationMinutes(Integer timeAllocationMinutes) {
            this.timeAllocationMinutes = timeAllocationMinutes;
        }
    }
}
