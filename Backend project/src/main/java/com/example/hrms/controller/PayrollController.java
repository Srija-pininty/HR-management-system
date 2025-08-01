package com.example.hrms.controller;

import com.example.hrms.dto.PayrollRequest;
import com.example.hrms.dto.PayrollResponse;
import com.example.hrms.service.PayrollService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payroll")
@RequiredArgsConstructor
public class PayrollController {

    private final PayrollService payrollService;

    @PostMapping
    public ResponseEntity<String> addPayroll(@RequestBody PayrollRequest request) {
        payrollService.addPayroll(request);
        return ResponseEntity.ok("Payroll added successfully.");
    }

    @GetMapping
    public ResponseEntity<List<PayrollResponse>> getAllPayrolls() {
        return ResponseEntity.ok(payrollService.getAllPayrolls());
    }

    @GetMapping("/employee/{id}")
    public ResponseEntity<List<PayrollResponse>> getPayrollsByEmployee(@PathVariable Long id) {
        return ResponseEntity.ok(payrollService.getPayrollsByEmployeeId(id));
    }

    @PutMapping("/{id}/pay")
    public ResponseEntity<String> markAsPaid(@PathVariable Long id) {
        payrollService.markAsPaid(id);
        return ResponseEntity.ok("Payroll marked as paid.");
    }
}
