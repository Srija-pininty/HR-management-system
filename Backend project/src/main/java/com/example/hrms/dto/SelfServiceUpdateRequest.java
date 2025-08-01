package com.example.hrms.dto;

import lombok.Data;

@Data
public class SelfServiceUpdateRequest {
    private String name;
    private String phone;
    private String address;
}