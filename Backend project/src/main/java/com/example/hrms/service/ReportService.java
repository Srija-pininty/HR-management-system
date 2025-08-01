package com.example.hrms.service;

import com.example.hrms.entity.Employee;
import com.example.hrms.repository.EmployeeRepository;
import com.example.hrms.repository.LeaveRepository;
import com.example.hrms.repository.PayrollRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final EmployeeRepository employeeRepository;
    private final LeaveRepository leaveRepository;
    private final PayrollRepository payrollRepository;

    public Map<String, Object> getSummaryReport() {
        Map<String, Object> summary = new HashMap<>();
        summary.put("totalEmployees", employeeRepository.count());
        summary.put("totalLeaves", leaveRepository.count());
        summary.put("totalPayrolls", payrollRepository.count());
        summary.put("paidPayrolls", payrollRepository.countByPaymentStatus(com.example.hrms.entity.Payroll.PaymentStatus.PAID));
        summary.put("pendingPayrolls", payrollRepository.countByPaymentStatus(com.example.hrms.entity.Payroll.PaymentStatus.PENDING));
        return summary;
    }
}
