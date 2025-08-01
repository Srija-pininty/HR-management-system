package com.example.hrms.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Applicant {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String name;
	private String email;
	private String resumeUrl; // or upload to storage

	@ManyToOne
	@JoinColumn(name = "job_posting_id")
	private JobPosting jobPosting;
}
