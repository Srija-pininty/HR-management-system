package com.example.hrms.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ReportSummaryDTO {
    private long totalEmployees;
    private long totalPayrolls;
    private long pendingPayrolls;
    private long totalLeaveRequests;
}
