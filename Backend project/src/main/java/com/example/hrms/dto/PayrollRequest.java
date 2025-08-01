package com.example.hrms.dto;

import lombok.Data;

@Data
public class PayrollRequest {
	private Long employeeId;
	private String salaryMonth;
	private double baseSalary;
	private double deductions;
	private double netSalary;
	private String paymentStatus;
}
