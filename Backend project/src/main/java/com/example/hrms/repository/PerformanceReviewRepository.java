package com.example.hrms.repository;

import com.example.hrms.entity.PerformanceReview;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PerformanceReviewRepository extends JpaRepository<PerformanceReview, Long> {

    @EntityGraph(attributePaths = "employee")
    List<PerformanceReview> findAll();

    @EntityGraph(attributePaths = "employee")
    List<PerformanceReview> findByEmployeeId(Long id);
}
