package com.examly.springapp.service;

import com.examly.springapp.exception.BadRequestException;
import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Employee;
import com.examly.springapp.model.LeaveRequest;
import com.examly.springapp.repository.EmployeeRepository;
import com.examly.springapp.repository.LeaveRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

@Service @RequiredArgsConstructor
public class LeaveRequestService {
    private static final Set<String> ALLOWED_TYPES = Set.of("Sick","Vacation","Personal");

    private final LeaveRequestRepository repo;
    private final EmployeeRepository employeeRepo;

    public LeaveRequest create(LeaveRequest req) {
        // basic validation
        Employee emp = employeeRepo.findById(req.getEmployeeId())
                .orElseThrow(() -> new BadRequestException("Invalid employee"));
        if (req.getStartDate() == null) throw new BadRequestException("Start date is required");
        if (req.getEndDate() == null) throw new BadRequestException("End date is required");
        if (req.getStartDate().isAfter(req.getEndDate()))
            throw new BadRequestException("Start date must be before or equal to end date");
        if (!ALLOWED_TYPES.contains(req.getLeaveType()))
            throw new BadRequestException("Invalid leave type");
        if (req.getReason() == null || req.getReason().trim().isEmpty())
            throw new BadRequestException("Reason cannot be empty");

        req.setStatus("Pending");
        req.setAppliedDate(LocalDate.now());
        return repo.save(req);
    }

    public LeaveRequest byId(Long id) {
        return repo.findById(id).orElseThrow(() ->
                new ResourceNotFoundException("Leave request not found"));
    }

    public List<LeaveRequest> all() { return repo.findAll(); }

    public List<LeaveRequest> byEmployee(Long empId) {
        return repo.findByEmployeeId(empId);
    }

    public LeaveRequest updateStatus(Long id, String status, Long managerId, String comments) {
        LeaveRequest lr = byId(id);
        if (!Set.of("Approved","Rejected").contains(status))
            throw new BadRequestException("Invalid status");
        lr.setStatus(status);
        lr.setReviewedBy(managerId);
        lr.setComments(comments);
        lr.setReviewedDate(LocalDate.now());

       
if ("Approved".equals(status)) {
            Employee emp = employeeRepo.findById(lr.getEmployeeId())
                    .orElseThrow(() -> new ResourceNotFoundException("Employee not found"));
            int days = (int) (lr.getEndDate().toEpochDay() - lr.getStartDate().toEpochDay() + 1);
            emp.setLeaveBalance(emp.getLeaveBalance() - days);
            employeeRepo.save(emp);
        }
        return repo.save(lr);
    }
}