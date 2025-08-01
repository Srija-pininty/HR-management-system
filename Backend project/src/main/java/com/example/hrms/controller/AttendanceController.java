package com.example.hrms.controller;

import com.example.hrms.dto.AttendanceResponse;
import com.example.hrms.service.AttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/attendance")
@RequiredArgsConstructor
public class AttendanceController {

    private final AttendanceService attendanceService;

    @PostMapping
    public ResponseEntity<?> mark(@RequestHeader("Authorization") String token) {
        try {
            AttendanceResponse attendance = attendanceService.markAttendance(token);
            return ResponseEntity.ok(attendance);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/employee/{id}")
    public List<AttendanceResponse> getByEmployee(@PathVariable Long id) {
        return attendanceService.getByEmployeeId(id);
    }

    @GetMapping
    public List<AttendanceResponse> getAll() {
        return attendanceService.getAll();
    }
}
