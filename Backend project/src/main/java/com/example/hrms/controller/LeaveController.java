package com.example.hrms.controller;

import com.example.hrms.entity.LeaveRequest;
import com.example.hrms.service.LeaveRequestService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class LeaveController {

    private final LeaveRequestService leaveRequestService;

    @PostMapping
    public ResponseEntity<LeaveRequest> apply(@RequestBody LeaveRequest leaveRequest,
                                              @RequestHeader("Authorization") String token) {
        return ResponseEntity.ok(leaveRequestService.applyLeave(leaveRequest, token));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<LeaveRequest> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(leaveRequestService.updateLeaveStatus(id, status));
    }

    @GetMapping
    public List<LeaveRequest> getAll() {
        return leaveRequestService.getAllLeaves();
    }

    @GetMapping("/employee")
    public List<LeaveRequest> getByEmployee(@RequestHeader("Authorization") String token) {
        return leaveRequestService.getLeavesByToken(token);
    }
}
