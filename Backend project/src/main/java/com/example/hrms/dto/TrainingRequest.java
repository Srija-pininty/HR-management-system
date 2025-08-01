package com.example.hrms.dto;

import lombok.Data;

@Data
public class TrainingRequest {
    private Long employeeId;
    private String title;
    private String description;
}
