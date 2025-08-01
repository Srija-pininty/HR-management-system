package com.example.hrms.repository;

import com.example.hrms.entity.TrainingRecord;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TrainingRecordRepository extends JpaRepository<TrainingRecord, Long> {
	List<TrainingRecord> findByEmployeeId(Long employeeId);
}
