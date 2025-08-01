package com.example.hrms.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class EmployeeResponse {
    private Long id;
    private String name;
    private String email;
    private String phone;
    private String address;
    private String department;
    private String role;
}
