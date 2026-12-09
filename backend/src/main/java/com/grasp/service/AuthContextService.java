package com.grasp.service;

import com.grasp.model.User;
import com.grasp.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class AuthContextService {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    
    // In a real application, this would be set by a security filter
    private static final ThreadLocal<Long> currentUserId = new ThreadLocal<>();

    public AuthContextService(UserRepository userRepository, JwtService jwtService) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    public Long getCurrentUserId() {
        Long userId = currentUserId.get();
        if (userId == null) {
            // For demo purposes, return a default user ID
            // In production, this would be extracted from JWT token
            return 1L;
        }
        return userId;
    }

    public User getCurrentUser() {
        Long userId = getCurrentUserId();
        return userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found"));
    }

    public void setCurrentUserId(Long userId) {
        currentUserId.set(userId);
    }

    public void clearCurrentUserId() {
        currentUserId.remove();
    }
}
