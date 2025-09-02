package com.examly.springapp.controller;

import com.examly.springapp.model.LeaveRequest;
import com.examly.springapp.service.LeaveRequestService;
import lombok.*;

import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/leaves")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class LeaveRequestController {

    private final LeaveRequestService service;

    @PostMapping
    public ResponseEntity<LeaveRequest> create(@RequestBody LeaveRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(req));
    }

    @GetMapping
    public List<LeaveRequest> all() { return service.all(); }

    @GetMapping("/{id}")
    public LeaveRequest byId(@PathVariable Long id) { return service.byId(id); }

    @GetMapping("/employee/{employeeId}")
    public List<LeaveRequest> byEmployee(@PathVariable Long employeeId) {
        return service.byEmployee(employeeId);
    }

    @PutMapping("/{id}/status")
    public LeaveRequest updateStatus(@PathVariable Long id, @RequestBody Map<String, Object> body) {
        String status = (String) body.get("status");
        Long reviewedBy = body.get("reviewedBy") == null ? null : Long.valueOf(body.get("reviewedBy").toString());
        String comments = (String) body.getOrDefault("comments", "");
        return service.updateStatus(id, status, reviewedBy, comments);
    }
}
