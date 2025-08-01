package com.example.hrms.repository;

import com.example.hrms.entity.Payroll;
import com.example.hrms.entity.Payroll.PaymentStatus;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PayrollRepository extends JpaRepository<Payroll, Long> {
	
	long countByPaymentStatus(Payroll.PaymentStatus status);
    void deleteByEmployeeId(Long employeeId);
//    List<Payroll> findByEmployeeId(Long employeeId);
	
	long countByPaymentStatus(String status);
//	long countByPaymentStatus(PaymentStatus status);
//    void deleteByEmployeeId(Long employeeId);

    // 🟢 Fix for employeeId and employeeName being empty in PayrollResponse
    @EntityGraph(attributePaths = {"employee"})
    List<Payroll> findByEmployeeId(Long employeeId);

    @Override
    @EntityGraph(attributePaths = {"employee"})
    List<Payroll> findAll();
}
