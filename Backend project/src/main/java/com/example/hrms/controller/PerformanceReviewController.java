package com.example.hrms.controller;

import com.example.hrms.dto.PerformanceReviewRequest;
import com.example.hrms.dto.PerformanceReviewResponse;
import com.example.hrms.service.PerformanceReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/performance")
@RequiredArgsConstructor
public class PerformanceReviewController {

    private final PerformanceReviewService reviewService;

    @PostMapping
    public ResponseEntity<String> submitReview(@RequestBody PerformanceReviewRequest request) {
        reviewService.submitReview(request);
        return ResponseEntity.ok("Review submitted.");
    }

    @GetMapping
    public ResponseEntity<List<PerformanceReviewResponse>> getAll() {
        return ResponseEntity.ok(reviewService.getAllReviews());
    }

    @GetMapping("/employee/{id}")
    public ResponseEntity<List<PerformanceReviewResponse>> getByEmployee(@PathVariable Long id) {
        return ResponseEntity.ok(reviewService.getReviewsByEmployeeId(id));
    }
}
