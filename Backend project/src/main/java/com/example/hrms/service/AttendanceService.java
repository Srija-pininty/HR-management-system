package com.example.hrms.service;

import com.example.hrms.dto.AttendanceResponse;
import com.example.hrms.entity.Attendance;
import com.example.hrms.entity.Employee;
import com.example.hrms.repository.AttendanceRepository;
import com.example.hrms.repository.EmployeeRepository;
import com.example.hrms.util.JwtUtil;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;
    private final JwtUtil jwtUtil;

    // ✅ Get all attendance records with employee details
    public List<AttendanceResponse> getAll() {
        return attendanceRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ✅ Get attendance records by employee ID
    public List<AttendanceResponse> getByEmployeeId(Long id) {
        return attendanceRepository.findByEmployeeId(id).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // ✅ Mark attendance for today by decoding JWT token
    @Transactional
    public AttendanceResponse markAttendance(String token) {
        if (token == null || !token.startsWith("Bearer ")) {
            throw new IllegalArgumentException("Missing or malformed Authorization header");
        }

        String jwt = token.replace("Bearer ", "");
        Long employeeId = jwtUtil.extractUserId(jwt);

        if (employeeId == null) {
            throw new IllegalArgumentException("Invalid JWT: Employee ID not found in token");
        }

        LocalDate today = LocalDate.now();

        if (attendanceRepository.existsByEmployeeIdAndDate(employeeId, today)) {
            throw new IllegalStateException("Attendance already marked for today");
        }

        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found for ID: " + employeeId));

        Attendance attendance = new Attendance();
        attendance.setEmployee(employee);
        attendance.setDate(today);
        attendance.setTime(LocalTime.now());

        return mapToResponse(attendanceRepository.save(attendance));
    }

    // 🔁 Convert Attendance entity to DTO
    private AttendanceResponse mapToResponse(Attendance attendance) {
        Employee emp = attendance.getEmployee();
        return AttendanceResponse.builder()
                .id(attendance.getId())
                .date(attendance.getDate())
                .time(attendance.getTime())
                .employeeId(emp != null ? emp.getId() : null)
                .employeeName(emp != null ? emp.getName() : "N/A")
                .build();
    }
}
