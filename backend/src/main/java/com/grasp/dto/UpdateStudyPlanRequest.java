package com.grasp.dto;

import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.util.List;

public class UpdateStudyPlanRequest {
    @Size(max = 255, message = "Title must not exceed 255 characters")
    private String title;
    
    private String description;
    
    private LocalDate deadline;
    
    private List<SubjectUpdateRequest> subjects;

    public UpdateStudyPlanRequest() {}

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

    public List<SubjectUpdateRequest> getSubjects() {
        return subjects;
    }

    public void setSubjects(List<SubjectUpdateRequest> subjects) {
        this.subjects = subjects;
    }

    public static class SubjectUpdateRequest {
        private Long id;
        private String name;
        private Integer timeAllocationMinutes;

        public SubjectUpdateRequest() {}

        public Long getId() {
            return id;
        }

        public void setId(Long id) {
            this.id = id;
        }

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public Integer getTimeAllocationMinutes() {
            return timeAllocationMinutes;
        }

        public void setTimeAllocationMinutes(Integer timeAllocationMinutes) {
            this.timeAllocationMinutes = timeAllocationMinutes;
        }
    }
}
