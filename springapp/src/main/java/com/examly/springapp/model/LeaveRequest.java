package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LeaveRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long employeeId;

    private LocalDate startDate;
    private LocalDate endDate;
    private String leaveType;
    private String reason;

    private String status; // Pending / Approved / Rejected
    private LocalDate appliedDate;

    private Long reviewedBy;
    private String comments;
}
