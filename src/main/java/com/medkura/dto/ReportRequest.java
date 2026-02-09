package com.medkura.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;

@Data
public class ReportRequest {

    @NotBlank(message = "Report name is required")
    private String name;

    @NotBlank(message = "Report type is required")
    private String type;

    @NotNull(message = "Report date is required")
    private LocalDate reportDate;

    private MultipartFile file;
}
