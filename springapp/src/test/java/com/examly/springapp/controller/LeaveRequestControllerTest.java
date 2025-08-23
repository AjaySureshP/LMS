package com.examly.springapp.controller;

import com.examly.springapp.model.LeaveRequest;
import com.examly.springapp.model.Employee;
import com.examly.springapp.repository.LeaveRequestRepository;
import com.examly.springapp.repository.EmployeeRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.time.LocalDate;
import java.util.List;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
public class LeaveRequestControllerTest {

    @Autowired
    private MockMvc mockMvc;
    @Autowired
    private ObjectMapper objectMapper;
    @Autowired
    private EmployeeRepository employeeRepository;
    @Autowired
    private LeaveRequestRepository leaveRequestRepository;

    @Test
    public void controller_testCreateLeaveRequest() throws Exception {
        Employee emp = employeeRepository.save(Employee.builder()
                .name("Bob Dylan")
                .email("bobdylan@example.com")
                .department("Music")
                .isManager(false)
                .managerId(1L)
                .leaveBalance(10)
                .build());

        LeaveRequest req = LeaveRequest.builder()
                .employeeId(emp.getId())
                .startDate(LocalDate.now().plusDays(2))
                .endDate(LocalDate.now().plusDays(3))
                .leaveType("Sick")
                .reason("Cold")
                .build();

        mockMvc.perform(post("/api/leaves")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(req)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.status").value("Pending"))
                .andExpect(jsonPath("$.appliedDate").exists());
    }

    @Test
    public void controller_testApproveLeaveRequest() throws Exception {
        Employee manager = employeeRepository.save(Employee.builder()
                .name("Mr Manager")
                .email("manager123@example.com")
                .department("Management")
                .isManager(true)
                .managerId(null)
                .leaveBalance(10)
                .build());
        Employee emp = employeeRepository.save(Employee.builder()
                .name("Tim Employee")
                .email("tim.employee@example.com")
                .department("Dept")
                .isManager(false)
                .managerId(manager.getId())
                .leaveBalance(5)
                .build());
        LeaveRequest lr = leaveRequestRepository.save(LeaveRequest.builder()
                .employeeId(emp.getId())
                .startDate(LocalDate.now().plusDays(1))
                .endDate(LocalDate.now().plusDays(2))
                .leaveType("Vacation")
                .reason("Fun")
                .status("Pending")
                .appliedDate(LocalDate.now())
                .build());
        // Approve
        mockMvc.perform(put("/api/leaves/" + lr.getId() + "/status")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{" +
                                "\"status\":\"Approved\"," +
                                "\"reviewedBy\":" + manager.getId() + ',' +
                                "\"comments\":\"All good\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("Approved"));
        // Check leave balance
        Employee empUpdated = employeeRepository.findById(emp.getId()).orElseThrow();
        int days = (int)(lr.getEndDate().toEpochDay() - lr.getStartDate().toEpochDay() + 1);
        assert(empUpdated.getLeaveBalance() == 5 - days);
    }

    @Test
    public void controller_testGetLeaveRequestsByEmployee() throws Exception {
        // Use seeded Employee 2 (Jane Smith) who should have 2 requests
        List<Employee> employees = employeeRepository.findAll();
        Employee jane = employees.stream().filter(e -> e.getEmail().equals("jane@example.com")).findFirst().orElse(null);
        assert jane != null;
        mockMvc.perform(get("/api/leaves/employee/" + jane.getId()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThanOrEqualTo(2))));
    }
}
