package com.example.citizenportal.controller;

import com.example.citizenportal.dto.LoginRequest;
import com.example.citizenportal.dto.RegisterRequest;
import com.example.citizenportal.model.User;
import com.example.citizenportal.repository.InMemoryStore;
import com.example.citizenportal.security.JwtUtil;
import java.util.HashMap;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AuthController {

    private final InMemoryStore store;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthController(InMemoryStore store, BCryptPasswordEncoder passwordEncoder, JwtUtil jwtUtil) {
        this.store = store;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@Validated @RequestBody RegisterRequest request) {
        if (store.findUserByEmail(request.getEmail()) != null) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Email already registered"
            ));
        }

        String userId = "user_" + System.currentTimeMillis();
        User user = new User(userId,
                request.getName(),
                request.getEmail(),
                request.getPhone(),
                request.getAadhaar(),
                passwordEncoder.encode(request.getPassword()));
        store.saveUser(user);

        return ResponseEntity.ok(Map.of(
                "success", true,
                "message", "Registration successful",
                "user", user
        ));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@Validated @RequestBody LoginRequest request) {
        User user = store.findUserByEmail(request.getEmail());
        if (user == null || !passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            return ResponseEntity.status(401).body(Map.of(
                    "success", false,
                    "message", "Invalid email or password"
            ));
        }

        String token = jwtUtil.generateToken(user.getId());
        Map<String, Object> body = new HashMap<>();
        body.put("success", true);
        body.put("message", "Login successful");
        body.put("token", token);
        body.put("user", user);

        return ResponseEntity.ok(body);
    }
}
