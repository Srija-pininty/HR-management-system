package com.example.hrms.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "payroll")
@Getter
@Setter
@NoArgsConstructor
public class Payroll {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String salaryMonth;

    private double baseSalary;
    private double deductions;
    private double netSalary;
    
    @Enumerated(EnumType.STRING)
    private PaymentStatus paymentStatus;

    // 🔁 Relationship with Employee
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "employee_id", nullable = false)
    @JsonIgnoreProperties({"payrolls", "attendanceRecords", "leaveRequests"}) // ✅ Prevent recursion
    private Employee employee;

    // Optional: Enum for payment status
    public enum PaymentStatus {
        PAID, PENDING
    }
}
