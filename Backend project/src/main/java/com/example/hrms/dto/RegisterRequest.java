// src/main/java/com/example/hrms/dto/RegisterRequest.java
package com.example.hrms.dto;

import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String phone;
    private String department;
    private String role;
}
