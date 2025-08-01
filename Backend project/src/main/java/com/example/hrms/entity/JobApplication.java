package com.example.hrms.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class JobApplication {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private Long jobId;
	private String candidateName;
	private String email;
	private String resumeUrl; // simulate upload
	private String status; // APPLIED, SHORTLISTED, REJECTED, HIRED
}
