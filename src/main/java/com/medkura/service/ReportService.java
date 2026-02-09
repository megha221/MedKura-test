package com.medkura.service;

import com.medkura.dto.ReportRequest;
import com.medkura.dto.ReportResponse;
import com.medkura.entity.Report;
import com.medkura.entity.User;
import com.medkura.exception.ResourceNotFoundException;
import com.medkura.repository.ReportRepository;
import com.medkura.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReportService {

    private final ReportRepository reportRepository;
    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    @Transactional
    public ReportResponse createReport(Long userId, String name, String type,
                                        java.time.LocalDate reportDate, MultipartFile file) throws IOException {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));

        String filePath = file != null && !file.isEmpty()
                ? fileStorageService.storeFile(file, userId)
                : "placeholder";

        Report report = Report.builder()
                .user(user)
                .name(name)
                .type(type)
                .reportDate(reportDate)
                .filePath(filePath)
                .status(Report.ReportStatus.UPLOADED)
                .summary(null)
                .build();

        report = reportRepository.save(report);

        return ReportResponse.fromEntity(report);
    }

    public List<ReportResponse> getReportsByUserId(Long userId) {
        return reportRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(ReportResponse::fromEntity)
                .collect(Collectors.toList());
    }

    public ReportResponse getReportById(Long reportId, Long userId) {
        Report report = reportRepository.findById(reportId)
                .orElseThrow(() -> new ResourceNotFoundException("Report", reportId));

        if (!report.getUser().getId().equals(userId)) {
            throw new ResourceNotFoundException("Report", reportId);
        }

        return ReportResponse.fromEntity(report);
    }

    @Transactional
    public ReportResponse updateStatus(Long reportId, Long userId, Report.ReportStatus status) {
        Report report = reportRepository.findById(reportId)
                .orElseThrow(() -> new ResourceNotFoundException("Report", reportId));

        if (!report.getUser().getId().equals(userId)) {
            throw new ResourceNotFoundException("Report", reportId);
        }

        report.setStatus(status);
        if (status == Report.ReportStatus.COMPLETED && report.getSummary() == null) {
            report.setSummary("Report \"" + report.getName() + "\" (" + report.getType() + ") has been processed successfully. " +
                    "Key findings and recommendations would be AI-generated from the report content in production.");
        }

        report = reportRepository.save(report);

        return ReportResponse.fromEntity(report);
    }
}
