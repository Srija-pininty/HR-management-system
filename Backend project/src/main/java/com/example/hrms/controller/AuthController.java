package com.example.hrms.controller;

import com.example.hrms.dto.AuthenticationRequest;
import com.example.hrms.dto.AuthenticationResponse;
import com.example.hrms.dto.RegisterRequest;
import com.example.hrms.entity.Employee;
import com.example.hrms.repository.EmployeeRepository;
import com.example.hrms.service.AuthenticationService;
import com.example.hrms.service.JwtService;
import com.example.hrms.service.OtpService;

import lombok.Data;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private AuthenticationService authenticationService;

    @Autowired
    private OtpService otpService;

    // ✅ LOGIN
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest request) {
        System.out.println("➡️ Login attempt for: " + request.getEmail());

        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword()));

            Employee user = employeeRepository.findByEmail(request.getEmail())
                    .orElseThrow(() -> new UsernameNotFoundException("User not found"));

            String token = jwtService.generateToken(user.getId(), user.getRole().name());

            Map<String, Object> response = new HashMap<>();
            response.put("token", token);
            response.put("user", user);

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            System.out.println("❌ Authentication failed: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid credentials");
        }
    }

    // ✅ REGISTER
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        AuthenticationResponse response = authenticationService.register(request);
        return ResponseEntity.ok(response);
    }

    // ✅ SEND OTP
    @PostMapping("/send-otp")
    public ResponseEntity<?> sendOtp(@RequestBody OtpRequest request) {
        String identifier = request.getPhone() != null ? request.getPhone() : request.getEmail();

        if (identifier == null) {
            return ResponseEntity.badRequest().body("Phone or email required");
        }

        otpService.generateOtp(identifier);
        return ResponseEntity.ok("OTP sent to " + (request.getPhone() != null ? "mobile" : "email"));
    }

    // ✅ VERIFY OTP
    @PostMapping("/verify-otp")
    public ResponseEntity<?> verifyOtp(@RequestBody OtpVerifyRequest request) {
        String identifier = request.getPhone() != null ? request.getPhone() : request.getEmail();

        boolean valid = otpService.validateOtp(identifier, request.getOtp());
        if (valid) {
            return ResponseEntity.ok("OTP verified successfully");
        } else {
            return ResponseEntity.badRequest().body("Invalid or expired OTP");
        }
    }

    // ✅ RESET PASSWORD
    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody PasswordResetRequest request) {
        String email = request.getEmail();
        String otp = request.getOtp();
        String newPassword = request.getNewPassword();

        Employee user = employeeRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        boolean valid = otpService.validateOtp(email, otp);
        if (!valid) {
            return ResponseEntity.badRequest().body("Invalid or expired OTP");
        }

        authenticationService.updatePassword(user, newPassword);
        return ResponseEntity.ok("Password reset successfully");
    }

    // 📦 DTOs

    @Data
    static class AuthRequest {
        private String email;
        private String password;
    }

    @Data
    static class OtpRequest {
        private String phone;
        private String email;
    }

    @Data
    static class OtpVerifyRequest {
        private String phone;
        private String email;
        private String otp;
    }

    @Data
    static class PasswordResetRequest {
        private String email;
        private String otp;
        private String newPassword;
    }
}
