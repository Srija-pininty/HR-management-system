package com.example.hrms.service;

import com.example.hrms.entity.JobPosting;
import com.example.hrms.repository.JobPostingRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobPostingService {

	private final JobPostingRepository jobPostingRepository;

	public JobPostingService(JobPostingRepository jobPostingRepository) {
		this.jobPostingRepository = jobPostingRepository;
	}

	// ✅ This is the required method
	public JobPosting create(JobPosting job) {
		return jobPostingRepository.save(job);
	}

	public List<JobPosting> getAll() {
		return jobPostingRepository.findAll();
	}
}
