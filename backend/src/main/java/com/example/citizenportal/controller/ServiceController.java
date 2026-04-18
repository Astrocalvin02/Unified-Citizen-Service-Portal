package com.example.citizenportal.controller;

import com.example.citizenportal.model.ApiResponse;
import com.example.citizenportal.model.ServiceItem;
import com.example.citizenportal.repository.InMemoryStore;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ServiceController {

    private final InMemoryStore store;

    public ServiceController(InMemoryStore store) {
        this.store = store;
    }

    @GetMapping("/services")
    public ApiResponse<List<ServiceItem>> getServices() {
        return new ApiResponse<>(true, null, store.getServices());
    }
}
