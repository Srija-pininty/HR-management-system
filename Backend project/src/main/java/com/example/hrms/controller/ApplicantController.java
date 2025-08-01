package com.example.hrms.controller;

import com.example.hrms.entity.Applicant;
import com.example.hrms.service.ApplicantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applicants")
public class ApplicantController {

	@Autowired
	private ApplicantService applicantService;

	@PostMapping
	public Applicant apply(@RequestBody Applicant applicant) {
		return applicantService.save(applicant);
	}

	@GetMapping
	public List<Applicant> getAllApplicants() {
		return applicantService.getAll();
	}
}
