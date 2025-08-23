package com.examly.springapp.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Name cannot be empty")
    private String name;

    @Column(unique = true, nullable = false)
    private String email;

    private String department;

    private Boolean isManager;

    private Long managerId;

    @Min(value = 0, message = "Leave balance cannot be negative")
    private Integer leaveBalance;
}
