package com.example.hrms.service;

import com.example.hrms.dto.PayrollRequest;
import com.example.hrms.dto.PayrollResponse;
import com.example.hrms.entity.Employee;
import com.example.hrms.entity.Payroll;
import com.example.hrms.repository.EmployeeRepository;
import com.example.hrms.repository.PayrollRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PayrollService {

    private final PayrollRepository payrollRepository;
    private final EmployeeRepository employeeRepository;

    public void addPayroll(PayrollRequest request) {
        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        Payroll payroll = new Payroll();
        payroll.setEmployee(employee);
        payroll.setSalaryMonth(request.getSalaryMonth());
        payroll.setBaseSalary(request.getBaseSalary());
        payroll.setDeductions(request.getDeductions());
        payroll.setNetSalary(request.getNetSalary());
        payroll.setPaymentStatus(Payroll.PaymentStatus.valueOf(request.getPaymentStatus()));

        payrollRepository.save(payroll);
    }

    public List<PayrollResponse> getAllPayrolls() {
        return payrollRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<PayrollResponse> getPayrollsByEmployeeId(Long employeeId) {
        return payrollRepository.findByEmployeeId(employeeId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public void markAsPaid(Long id) {
        Payroll payroll = payrollRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payroll not found"));
        payroll.setPaymentStatus(Payroll.PaymentStatus.PAID);
        payrollRepository.save(payroll);
    }

    private PayrollResponse mapToResponse(Payroll payroll) {
        return PayrollResponse.builder()
                .id(payroll.getId())
                .employeeId(payroll.getEmployee().getId())
                .employeeName(payroll.getEmployee().getName())
                .salaryMonth(payroll.getSalaryMonth())
                .baseSalary(payroll.getBaseSalary())
                .deductions(payroll.getDeductions())
                .netSalary(payroll.getNetSalary())
                .paymentStatus(payroll.getPaymentStatus().name())
                .build();
    }
}
