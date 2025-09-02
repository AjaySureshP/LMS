package com.examly.springapp.config;

import com.examly.springapp.model.Employee;
import com.examly.springapp.model.LeaveRequest;
import com.examly.springapp.repository.EmployeeRepository;
import com.examly.springapp.repository.LeaveRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
@RequiredArgsConstructor
public class DataLoader implements CommandLineRunner {
    
    private final EmployeeRepository employeeRepository;
    private final LeaveRequestRepository leaveRequestRepository;

    @Override
    public void run(String... args) {
        if (employeeRepository.count() == 0) {
            // Create test employees
            Employee john = employeeRepository.save(Employee.builder()
                    .name("John Doe")
                    .email("john@example.com")
                    .department("Engineering")
                    .isManager(true)
                    .leaveBalance(20)
                    .build());

            Employee jane = employeeRepository.save(Employee.builder()
                    .name("Jane Smith")
                    .email("jane@example.com")
                    .department("Engineering")
                    .isManager(false)
                    .managerId(john.getId())
                    .leaveBalance(15)
                    .build());

            // Create test leave requests for Jane
            leaveRequestRepository.save(LeaveRequest.builder()
                    .employeeId(jane.getId())
                    .startDate(LocalDate.now().minusDays(10))
                    .endDate(LocalDate.now().minusDays(8))
                    .leaveType("Sick")
                    .reason("Flu")
                    .status("Approved")
                    .appliedDate(LocalDate.now().minusDays(15))
                    .reviewedBy(john.getId())
                    .reviewedDate(LocalDate.now().minusDays(12))
                    .build());

            leaveRequestRepository.save(LeaveRequest.builder()
                    .employeeId(jane.getId())
                    .startDate(LocalDate.now().plusDays(5))
                    .endDate(LocalDate.now().plusDays(7))
                    .leaveType("Vacation")
                    .reason("Holiday")
                    .status("Pending")
                    .appliedDate(LocalDate.now().minusDays(2))
                    .build());
        }
    }
}