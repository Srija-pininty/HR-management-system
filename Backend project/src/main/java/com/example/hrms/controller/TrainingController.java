package com.example.hrms.controller;

import com.example.hrms.dto.TrainingRequest;
import com.example.hrms.entity.TrainingRecord;
import com.example.hrms.service.JwtService;
import com.example.hrms.service.TrainingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/training")
public class TrainingController {

    @Autowired
    private TrainingService trainingService;

    @Autowired
    private JwtService jwtService;

    @PostMapping
    public ResponseEntity<?> assignTraining(@RequestBody TrainingRecord training,
                                            @RequestHeader("Authorization") String token) {
        try {
            Map<String, Object> claims = jwtService.validateToken(token.replace("Bearer ", ""));
            Object roleObj = claims.get("role");
            if (roleObj == null) {
                return ResponseEntity.status(401).body("Unauthorized: Role missing in token");
            }
            String role = roleObj.toString();

            if (!role.equals("HR") && !role.equals("ADMIN")) {
                return ResponseEntity.status(403).body("Access denied");
            }

            training.setStatus("ASSIGNED");
            return ResponseEntity.ok(trainingService.save(training));
        } catch (Exception e) {
            e.printStackTrace(); // ✅ log to backend console
            return ResponseEntity.status(500).body("Internal error: " + e.getMessage());
        }
    }


    @PutMapping("/{id}")
    public ResponseEntity<?> updateStatus(@PathVariable Long id,
                                          @RequestBody TrainingRecord update,
                                          @RequestHeader("Authorization") String token) {
        Map<String, Object> claims = jwtService.validateToken(token.replace("Bearer ", ""));
        Long userId = Long.valueOf(claims.get("sub").toString());
        String role = claims.get("role").toString();

        Optional<TrainingRecord> recordOpt = trainingService.getById(id);
        if (recordOpt.isEmpty())
            return ResponseEntity.status(404).body("Training not found");

        TrainingRecord record = recordOpt.get();
        if (!role.equals("ADMIN") && !role.equals("HR") && !record.getEmployeeId().equals(userId)) {
            return ResponseEntity.status(403).body("Access denied");
        }

        record.setStatus(update.getStatus());
        record.setCertificationUrl(update.getCertificationUrl());
        return ResponseEntity.ok(trainingService.save(record));
    }

    @GetMapping("/employee/{id}")
    public ResponseEntity<?> getEmployeeTrainings(@PathVariable Long id,
                                                  @RequestHeader("Authorization") String token) {
        Map<String, Object> claims = jwtService.validateToken(token.replace("Bearer ", ""));
        String role = claims.get("role").toString();
        String userId = claims.get("sub").toString();

        if (role.equals("EMPLOYEE") && !userId.equals(id.toString())) {
            return ResponseEntity.status(403).body("Access denied");
        }

        return ResponseEntity.ok(trainingService.getByEmployeeId(id));
    }

    @GetMapping
    public List<TrainingRecord> getAllTrainings() {
        return trainingService.getAll();
    }
}
