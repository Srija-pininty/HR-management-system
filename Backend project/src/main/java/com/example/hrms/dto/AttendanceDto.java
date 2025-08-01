package com.example.hrms.dto;

import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
public class AttendanceDto {
    private Long id;
    private LocalDate date;
    private LocalTime time;
    private Long employeeId;
}
