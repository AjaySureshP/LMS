package com.examly.springapp.service;

import com.examly.springapp.model.Employee;
import com.examly.springapp.model.LeaveRequest;
import com.examly.springapp.repository.EmployeeRepository;
import com.examly.springapp.repository.LeaveRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class LeaveRequestService {

    @Autowired
    private LeaveRequestRepository leaveRequestRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    // Create new leave request
    public LeaveRequest createLeaveRequest(LeaveRequest request) {
        request.setStatus("Pending");
        request.setAppliedDate(LocalDate.now());
        return leaveRequestRepository.save(request);
    }

    // Update status (Approve/Reject)
    public LeaveRequest updateLeaveStatus(Long requestId, String status, Long reviewedBy, String comments) {
        LeaveRequest lr = leaveRequestRepository.findById(requestId)
                .orElseThrow(() -> new RuntimeException("Leave Request not found"));

        lr.setStatus(status);
        lr.setReviewedBy(reviewedBy);
        lr.setComments(comments);

        if ("Approved".equalsIgnoreCase(status)) {
            Employee emp = employeeRepository.findById(lr.getEmployeeId())
                    .orElseThrow(() -> new RuntimeException("Employee not found"));

            int days = (int) (lr.getEndDate().toEpochDay() - lr.getStartDate().toEpochDay() + 1);
            if (emp.getLeaveBalance() < days) {
                throw new RuntimeException("Not enough leave balance");
            }
            emp.setLeaveBalance(emp.getLeaveBalance() - days);
            employeeRepository.save(emp);
        }

        return leaveRequestRepository.save(lr);
    }

    // Get leave requests for employee
    public List<LeaveRequest> getLeaveRequestsByEmployee(Long employeeId) {
        return leaveRequestRepository.findByEmployeeId(employeeId);
    }
}
