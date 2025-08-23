package com.examly.springapp.controller;

import com.examly.springapp.model.Employee;
import com.examly.springapp.model.LeaveRequest;
import com.examly.springapp.repository.EmployeeRepository;
import com.examly.springapp.repository.LeaveRequestRepository;

import jakarta.persistence.Table;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/leaves")
@Table(name="Employee")
public class LeaveRequestController {

    @Autowired
    private LeaveRequestRepository leaveRequestRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @GetMapping("/{id}")
public ResponseEntity<LeaveRequest> getLeaveRequestById(@PathVariable Long id) {
    LeaveRequest leaveRequest = leaveRequestRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Leave Request not found with id: " + id));
    return ResponseEntity.ok(leaveRequest);
}

    @PostMapping
    public ResponseEntity<LeaveRequest> createLeave(@RequestBody LeaveRequest leaveRequest) {
        leaveRequest.setStatus("Pending");
        leaveRequest.setAppliedDate(LocalDate.now());
        LeaveRequest saved = leaveRequestRepository.save(leaveRequest);
        return ResponseEntity.status(201).body(saved);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<LeaveRequest> updateLeaveStatus(@PathVariable Long id, @RequestBody LeaveRequest req) {
        LeaveRequest lr = leaveRequestRepository.findById(id).orElseThrow();
        lr.setStatus(req.getStatus());
        lr.setReviewedBy(req.getReviewedBy());
        lr.setComments(req.getComments());

        // Deduct leave balance if approved
        if ("Approved".equalsIgnoreCase(req.getStatus())) {
            Employee emp = employeeRepository.findById(lr.getEmployeeId()).orElseThrow();
            int days = (int) (lr.getEndDate().toEpochDay() - lr.getStartDate().toEpochDay() + 1);
            emp.setLeaveBalance(emp.getLeaveBalance() - days);
            employeeRepository.save(emp);
        }

        LeaveRequest updated = leaveRequestRepository.save(lr);
        return ResponseEntity.ok(updated);
    }
    
    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<LeaveRequest>> getByEmployee(@PathVariable Long employeeId) {
        List<LeaveRequest> requests = leaveRequestRepository.findByEmployeeId(employeeId);
        return ResponseEntity.ok(requests);
    }
}
