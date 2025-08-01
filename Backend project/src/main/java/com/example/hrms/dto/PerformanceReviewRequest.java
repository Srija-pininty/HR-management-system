package com.example.hrms.dto;

import java.time.LocalDate;

import lombok.Data;

@Data
public class PerformanceReviewRequest {
    private Long employeeId;
    private LocalDate reviewDate;
    private String reviewer;
    private String feedback;
    private int rating;

    private String period;
    private String goal;

}

