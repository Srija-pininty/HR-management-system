package com.example.hrms.controller;

import com.example.hrms.entity.JobPosting;
import com.example.hrms.service.JobPostingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobPostingController {

	@Autowired
	private JobPostingService jobPostingService;

	@PostMapping
	public JobPosting createJob(@RequestBody JobPosting job) {
		return jobPostingService.create(job);
	}

	@GetMapping
	public List<JobPosting> getAllJobs() {
		return jobPostingService.getAll();
	}
}
