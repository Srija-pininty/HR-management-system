package com.example.hrms.service;

import com.example.hrms.dto.PerformanceReviewRequest;
import com.example.hrms.dto.PerformanceReviewResponse;
import com.example.hrms.entity.Employee;
import com.example.hrms.entity.PerformanceReview;
import com.example.hrms.repository.EmployeeRepository;
import com.example.hrms.repository.PerformanceReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PerformanceReviewService {

    private final PerformanceReviewRepository reviewRepository;
    private final EmployeeRepository employeeRepository;

    public void submitReview(PerformanceReviewRequest request) {
        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found"));

        PerformanceReview review = PerformanceReview.builder()
                .employee(employee)
                .reviewDate(request.getReviewDate())
                .reviewer(request.getReviewer())     // ✅ Set reviewer from request
                .feedback(request.getFeedback())
                .rating(request.getRating())
                .goal(request.getGoal())
                .period(request.getPeriod())
                .build();

        reviewRepository.save(review);
    }

    public List<PerformanceReviewResponse> getAllReviews() {
        return reviewRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<PerformanceReviewResponse> getReviewsByEmployeeId(Long id) {
        return reviewRepository.findByEmployeeId(id).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private PerformanceReviewResponse mapToResponse(PerformanceReview review) {
        return PerformanceReviewResponse.builder()
                .id(review.getId())
                .employeeId(review.getEmployee().getId())
                .employeeName(review.getEmployee().getName())
                .reviewer(review.getReviewer())     // ✅ Include reviewer in response
                .period(review.getPeriod())
                .goal(review.getGoal())
                .feedback(review.getFeedback())
                .rating(review.getRating())
                .reviewDate(review.getReviewDate())
                .build();
    }
}
