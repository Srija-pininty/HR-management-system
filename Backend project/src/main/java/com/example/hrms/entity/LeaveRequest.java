package com.example.hrms.entity;

import jakarta.persistence.*;
import lombok.*;
import java.sql.Date;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeaveRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Date startDate;
    private Date endDate;
    private String reason;
    private String status;

    private Date appliedDate;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;
    
}
