package com.example.hrms.service;

import com.example.hrms.entity.Employee;
import com.example.hrms.entity.LeaveRequest;
import com.example.hrms.repository.EmployeeRepository;
import com.example.hrms.repository.LeaveRequestRepository;
import com.example.hrms.util.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.sql.Date;
import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class LeaveRequestService {

    private final LeaveRequestRepository leaveRequestRepository;
    private final EmployeeRepository employeeRepository;
    private final JwtUtil jwtUtil;

    public LeaveRequest applyLeave(LeaveRequest request, String token) {
        Long employeeId = jwtUtil.extractUserId(token.replace("Bearer ", ""));
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        request.setEmployee(employee);
        request.setStatus("PENDING");
        request.setAppliedDate(Date.valueOf(LocalDate.now()));

        return leaveRequestRepository.save(request);
    }

    public LeaveRequest updateLeaveStatus(Long leaveId, String status) {
        LeaveRequest leave = leaveRequestRepository.findById(leaveId)
                .orElseThrow(() -> new RuntimeException("Leave request not found"));
        leave.setStatus(status.toUpperCase());
        return leaveRequestRepository.save(leave);
    }

    public List<LeaveRequest> getAllLeaves() {
        return leaveRequestRepository.findAll();
    }

    public List<LeaveRequest> getLeavesByToken(String token) {
        Long employeeId = jwtUtil.extractUserId(token.replace("Bearer ", ""));
        return leaveRequestRepository.findByEmployeeId(employeeId);
    }
}
