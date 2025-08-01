package com.example.hrms.controller;

import com.example.hrms.entity.JobApplication;
import com.example.hrms.service.JobApplicationService;
import com.example.hrms.service.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

	@Autowired
	private JobApplicationService service;

	@Autowired
	private JwtService jwtService;

	@PostMapping
	public JobApplication apply(@RequestBody JobApplication app) {
		app.setStatus("APPLIED");
		return service.save(app);
	}

	@GetMapping("/job/{jobId}")
	public List<JobApplication> byJob(@PathVariable Long jobId) {
		return service.getByJobId(jobId);
	}

	@PutMapping("/{id}")
	public ResponseEntity<?> updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body,
			@RequestHeader("Authorization") String token) {
		Map<String, Object> claims = jwtService.validateToken(token.replace("Bearer ", ""));
		if (!claims.get("role").equals("HR") && !claims.get("role").equals("ADMIN"))
			return ResponseEntity.status(403).body("Access denied");

		JobApplication app = service.getById(id).orElse(null);
		if (app == null)
			return ResponseEntity.notFound().build();
		app.setStatus(body.get("status"));
		return ResponseEntity.ok(service.save(app));
	}
}
