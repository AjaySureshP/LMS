package com.examly.springapp.service;

import com.examly.springapp.exception.BadRequestException;
import com.examly.springapp.exception.ResourceNotFoundException;
import com.examly.springapp.model.Employee;
import com.examly.springapp.repository.EmployeeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service @RequiredArgsConstructor
public class EmployeeService {
    private final EmployeeRepository repo;

    public Employee create(Employee e) {
        if (e.getName() == null || e.getName().trim().isEmpty())
            throw new BadRequestException("Name cannot be empty");
        if (e.getLeaveBalance() != null && e.getLeaveBalance() < 0)
            throw new BadRequestException("Leave balance must be non-negative");
        if (e.getEmail() == null || e.getEmail().trim().isEmpty())
            throw new BadRequestException("Email is required");
        if (repo.existsByEmail(e.getEmail()))
            throw new BadRequestException("Email must be unique");

        if (e.getIsManager() == null) e.setIsManager(false);
        if (e.getLeaveBalance() == null) e.setLeaveBalance(0);
        return repo.save(e);
    }

    public List<Employee> all() { return repo.findAll(); }

    public Employee byId(Long id) {
        return repo.findById(id).orElseThrow(() ->
                new ResourceNotFoundException("Employee not found"));
    }

    public Employee save(Employee e) { return repo.save(e); }
}
