package com.example.hrms.controller;

import com.example.hrms.dto.SelfServiceUpdateRequest;
import com.example.hrms.service.EmployeeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/self")
@RequiredArgsConstructor
public class SelfServiceController {

    private final EmployeeService employeeService;

    @PutMapping("/profile/{id}")
    public ResponseEntity<String> updateSelfProfile(
            @PathVariable Long id,
            @RequestBody SelfServiceUpdateRequest request) {
        employeeService.updateSelfProfile(id, request);
        return ResponseEntity.ok("Profile updated successfully.");
    }
}

