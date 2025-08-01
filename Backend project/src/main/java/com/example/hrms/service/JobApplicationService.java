package com.example.hrms.service;

import com.example.hrms.entity.JobApplication;
import com.example.hrms.repository.JobApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class JobApplicationService {
	@Autowired
	private JobApplicationRepository repo;

	public JobApplication save(JobApplication app) {
		return repo.save(app);
	}

	public List<JobApplication> getAll() {
		return repo.findAll();
	}

	public List<JobApplication> getByJobId(Long jobId) {
		return repo.findByJobId(jobId);
	}

	public Optional<JobApplication> getById(Long id) {
		return repo.findById(id);
	}
}
