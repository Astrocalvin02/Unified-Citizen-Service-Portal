package com.example.citizenportal.controller;

import com.example.citizenportal.model.ApiResponse;
import com.example.citizenportal.model.ApplicationRecord;
import com.example.citizenportal.model.ServiceItem;
import com.example.citizenportal.repository.InMemoryStore;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.time.Instant;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
public class ApplicationController {

    private final InMemoryStore store;
    private static final Path UPLOAD_DIR = Path.of("backend-uploads");

    public ApplicationController(InMemoryStore store) throws IOException {
        this.store = store;
        if (!Files.exists(UPLOAD_DIR)) {
            Files.createDirectories(UPLOAD_DIR);
        }
    }

    @PostMapping(value = "/apply", consumes = {"multipart/form-data"})
    public ResponseEntity<?> submitApplication(
            @RequestParam("user_id") String userId,
            @RequestParam("service_id") String serviceId,
            @RequestParam("name") String name,
            @RequestParam("email") String email,
            @RequestParam("phone") String phone,
            @RequestParam("aadhaar") String aadhaar,
            @RequestParam("address") String address,
            @RequestParam(value = "notes", required = false) String notes,
            @RequestParam(value = "documents", required = false) MultipartFile[] documents
    ) {
        ServiceItem service = store.findService(serviceId);
        if (service == null) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Service not found"
            ));
        }

        List<String> savedFiles = new ArrayList<>();
        if (documents != null) {
            for (MultipartFile document : documents) {
                if (document.isEmpty()) {
                    continue;
                }
                String filename = System.currentTimeMillis() + "_" + document.getOriginalFilename();
                Path target = UPLOAD_DIR.resolve(filename);
                try {
                    Files.copy(document.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
                    savedFiles.add(filename);
                } catch (IOException ex) {
                    return ResponseEntity.status(500).body(Map.of(
                            "success", false,
                            "message", "File upload failed"
                    ));
                }
            }
        }

        String applicationId = "app_" + System.currentTimeMillis();
        String createdAt = DateTimeFormatter.ISO_INSTANT.format(Instant.now().atOffset(ZoneOffset.UTC));
        String expectedCompletion = DateTimeFormatter.ISO_INSTANT.format(Instant.now().plusSeconds(7 * 24 * 3600).atOffset(ZoneOffset.UTC));

        ApplicationRecord application = new ApplicationRecord(
                applicationId,
                userId,
                serviceId,
                service.getName(),
                name,
                email,
                phone,
                aadhaar,
                address,
                notes,
                "pending",
                "Application submitted successfully",
                createdAt,
                expectedCompletion,
                savedFiles
        );

        store.saveApplication(application);
        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Application submitted successfully",
                "data", Map.of(
                        "applicationId", applicationId,
                        "status", "pending",
                        "submittedAt", createdAt
                )
        ));
    }

    @GetMapping("/status/{userId}")
    public ApiResponse<List<ApplicationRecord>> getStatus(@PathVariable String userId) {
        List<ApplicationRecord> applications = store.findApplicationsByUserId(userId);
        return new ApiResponse<>(true, null, applications);
    }
}
