package com.example.hrms.dto;

import lombok.Data;

@Data
public class EmployeeRequest {
    private String name;
    private String phone;
    private String address;
    private String department;
}
