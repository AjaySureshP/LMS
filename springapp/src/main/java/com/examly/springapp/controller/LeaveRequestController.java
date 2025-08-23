package com.examly.springapp.controller;

import com.examly.springapp.model.LeaveRequest;
import com.examly.springapp.service.LeaveRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
public class LeaveRequestController {

    @Autowired
    private LeaveRequestService leaveRequestService;

    @PostMapping
    public ResponseEntity<LeaveRequest> createLeave(@RequestBody LeaveRequest leaveRequest) {
        LeaveRequest saved = leaveRequestService.createLeaveRequest(leaveRequest);
        return ResponseEntity.status(201).body(saved);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<LeaveRequest> updateLeaveStatus(@PathVariable Long id, @RequestBody LeaveRequest req) {
        LeaveRequest updated = leaveRequestService.updateLeaveStatus(id, req.getStatus(), req.getReviewedBy(), req.getComments());
        return ResponseEntity.ok(updated);
    }

    @GetMapping("/employee/{employeeId}")
    public ResponseEntity<List<LeaveRequest>> getByEmployee(@PathVariable Long employeeId) {
        return ResponseEntity.ok(leaveRequestService.getLeaveRequestsByEmployee(employeeId));
    }
}
