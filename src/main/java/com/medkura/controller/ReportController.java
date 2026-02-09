package com.medkura.controller;

import com.medkura.dto.ReportResponse;
import com.medkura.dto.StatusUpdateRequest;
import com.medkura.entity.Report;
import com.medkura.service.ReportService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
public class ReportController {

    private final ReportService reportService;

    @PostMapping
    public ResponseEntity<ReportResponse> createReport(
            @RequestParam("name") String name,
            @RequestParam("type") String type,
            @RequestParam("reportDate") String reportDate,
            @RequestParam(value = "file", required = false) MultipartFile file,
            Authentication authentication) throws Exception {

        Long userId = (Long) authentication.getPrincipal();
        java.time.LocalDate date = java.time.LocalDate.parse(reportDate);

        ReportResponse response = reportService.createReport(userId, name, type, date, file);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<ReportResponse>> getReports(Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        List<ReportResponse> reports = reportService.getReportsByUserId(userId);
        return ResponseEntity.ok(reports);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReportResponse> getReport(
            @PathVariable Long id,
            Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        ReportResponse report = reportService.getReportById(id, userId);
        return ResponseEntity.ok(report);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ReportResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusUpdateRequest request,
            Authentication authentication) {
        Long userId = (Long) authentication.getPrincipal();
        ReportResponse report = reportService.updateStatus(id, userId, request.getStatus());
        return ResponseEntity.ok(report);
    }
}
