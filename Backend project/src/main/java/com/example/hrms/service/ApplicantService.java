package com.example.hrms.service;

import com.example.hrms.entity.Applicant;
import com.example.hrms.repository.ApplicantRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicantService {

	private final ApplicantRepository repo;

	public ApplicantService(ApplicantRepository repo) {
		this.repo = repo;
	}

	public Applicant save(Applicant applicant) {
		return repo.save(applicant);
	}

	public List<Applicant> getAll() {
		return repo.findAll();
	}
}
