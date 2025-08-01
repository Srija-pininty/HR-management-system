package com.example.hrms.service;

import com.example.hrms.entity.TrainingRecord;
import com.example.hrms.repository.TrainingRecordRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TrainingService {

	@Autowired
	private TrainingRecordRepository repository;

	public TrainingRecord save(TrainingRecord training) {
		return repository.save(training);
	}

	public List<TrainingRecord> getAll() {
		return repository.findAll();
	}

	public List<TrainingRecord> getByEmployeeId(Long id) {
		return repository.findByEmployeeId(id);
	}

	public Optional<TrainingRecord> getById(Long id) {
		return repository.findById(id);
	}
}
