package com.example.hrms.service;

import com.example.hrms.dto.AuthenticationRequest;
import com.example.hrms.dto.AuthenticationResponse;
import com.example.hrms.dto.RegisterRequest;
import com.example.hrms.entity.Employee;
import com.example.hrms.enums.Role;
import com.example.hrms.repository.EmployeeRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    // ✅ REGISTER
    public AuthenticationResponse register(RegisterRequest request) {
        Role role = Role.EMPLOYEE;

        try {
            role = Role.valueOf(request.getRole().toUpperCase());
        } catch (Exception e) {
            throw new IllegalArgumentException("Invalid role: " + request.getRole());
        }

        Employee employee = Employee.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .department(request.getDepartment())
                .role(role)
                .build();

        employeeRepository.save(employee);

        // ✅ Generate token with role included
        String jwtToken = jwtService.generateToken(employee.getId(), role.name());

        return AuthenticationResponse.builder()
                .token(jwtToken)
                .build();
    }

    // ✅ LOGIN
    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

        Employee employee = employeeRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password"));

        // ✅ Generate token with role included
        String jwtToken = jwtService.generateToken(employee.getId(), employee.getRole().name());

        return AuthenticationResponse.builder()
                .token(jwtToken)
                .build();
    }

    public void updatePassword(Employee user, String newPassword) {
        user.setPassword(passwordEncoder.encode(newPassword));
        employeeRepository.save(user);
    }
}
