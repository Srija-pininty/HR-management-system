package com.example.hrms.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class TrainingRecord {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private Long employeeId;

	private String title;
	private String description;
	private String status; // ASSIGNED, IN_PROGRESS, COMPLETED
	private String certificationUrl;
}
