package com.example.citizenportal.controller;

import com.example.citizenportal.dto.GrievanceRequest;
import com.example.citizenportal.model.ApiResponse;
import com.example.citizenportal.model.Grievance;
import com.example.citizenportal.repository.InMemoryStore;
import java.time.Instant;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class GrievanceController {

    private final InMemoryStore store;

    public GrievanceController(InMemoryStore store) {
        this.store = store;
    }

    @GetMapping("/grievance")
    public ApiResponse<List<Grievance>> getGrievances() {
        return new ApiResponse<>(true, null, store.getAllGrievances());
    }

    @PostMapping("/grievance")
    public ResponseEntity<?> submitGrievance(@Validated @RequestBody GrievanceRequest request) {
        String grievanceId = "griev_" + System.currentTimeMillis();
        String createdAt = DateTimeFormatter.ISO_INSTANT.format(Instant.now().atOffset(ZoneOffset.UTC));

        Grievance grievance = new Grievance(
                grievanceId,
                request.getUser_id(),
                request.getService_id(),
                request.getCategory(),
                request.getSubject(),
                request.getDescription(),
                "pending",
                createdAt,
                createdAt
        );

        store.saveGrievance(grievance);
        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Grievance submitted successfully",
                "data", Map.of(
                        "id", grievanceId,
                        "created_at", createdAt
                )
        ));
    }
}
