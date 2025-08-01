package com.example.hrms.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;

@Data
@Builder
public class PerformanceReviewResponse {
    private Long id;
    private Long employeeId;
    private String employeeName;
    private String reviewer;        // ✅ Added reviewer
    private String period;
    private String goal;
    private String feedback;
    private int rating;
    private LocalDate reviewDate;
}
