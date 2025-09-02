package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "leave_requests")
@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class LeaveRequest {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false) private Long employeeId;
    @Column(nullable = false) private LocalDate startDate;
    @Column(nullable = false) private LocalDate endDate;

    @Column(nullable = false) private String leaveType;   // Sick | Vacation | Personal
    @Column(nullable = false) private String reason;

    @Column(nullable = false) private String status = "Pending";
    private LocalDate appliedDate;

    private Long reviewedBy;
    private LocalDate reviewedDate;
    private String comments;
}
