package com.example.hrms.dto;

import com.example.hrms.entity.Payroll;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class PayrollResponse {
    private Long id;
    private Long employeeId;
    private String employeeName;
    private String salaryMonth;
    private double baseSalary;
    private double deductions;
    private double netSalary;
    private String paymentStatus;
}
