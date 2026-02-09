package com.medkura.dto;

import com.medkura.entity.Report;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class StatusUpdateRequest {

    @NotNull(message = "Status is required")
    private Report.ReportStatus status;
}
