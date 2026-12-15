package com.Kode.Lost.Found.controller;

import com.Kode.Lost.Found.model.*;
import com.Kode.Lost.Found.repository.*;
import com.Kode.Lost.Found.util.ApiResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/admin")
public class AdminController {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private LostItemRepository lostRepo;

    @Autowired
    private FoundItemRepository foundRepo;

    @Autowired
    private ClaimRepository claimRepo;

    // Admin Check
    private void checkAdmin(String role) {

        if (role == null || !role.equals("ADMIN")) {

            throw new RuntimeException(
                    "Access Denied : Admin only"
            );
        }
    }

    // Dashboard API
    @GetMapping("/dashboard")
    public ApiResponse<?> dashboard(
            @RequestHeader("X-ROLE") String role) {

        checkAdmin(role);

        long totalUsers = userRepo.count();

        long totalLostItems = lostRepo.count();

        long totalFoundItems = foundRepo.count();

        long totalClaims = claimRepo.count();

        Map<String, Object> data =
                new HashMap<>();

        data.put("totalUsers", totalUsers);

        data.put("totalLostItems",
                totalLostItems);

        data.put("totalFoundItems",
                totalFoundItems);

        data.put("totalClaims",
                totalClaims);

        return new ApiResponse<>(
                true,
                "Dashboard Statistics",
                data
        );
    }

    // Get All Users
    @GetMapping("/users")
    public ApiResponse<List<User>> getUsers(
            @RequestHeader("X-ROLE") String role) {

        checkAdmin(role);

        List<User> users = new java.util.ArrayList<>();
        for (User u : userRepo.findAll()) {
            User safe = new User();
            safe.setId(u.getId());
            safe.setName(u.getName());
            safe.setEmail(u.getEmail());
            safe.setRole(u.getRole());
            users.add(safe);
        }

        return new ApiResponse<>(
                true,
                "All Users",
                users
        );
    }

    // Get All Lost Items
    @GetMapping("/lost")
    public ApiResponse<List<LostItem>> getLostItems(
            @RequestHeader("X-ROLE") String role) {

        checkAdmin(role);

        return new ApiResponse<>(
                true,
                "All Lost Items",
                lostRepo.findAll()
        );
    }

    // Get All Found Items
    @GetMapping("/found")
    public ApiResponse<List<FoundItem>> getFoundItems(
            @RequestHeader("X-ROLE") String role) {

        checkAdmin(role);

        return new ApiResponse<>(
                true,
                "All Found Items",
                foundRepo.findAll()
        );
    }

    // Get All Claims
    @GetMapping("/claims")
    public ApiResponse<List<Claim>> getClaims(
            @RequestHeader("X-ROLE") String role) {

        checkAdmin(role);

        return new ApiResponse<>(
                true,
                "All Claims",
                claimRepo.findAll()
        );
    }

    // Approve Claim
    @PutMapping("/claim/approve/{id}")
    public ApiResponse<?> approveClaim(
            @PathVariable Long id,
            @RequestHeader("X-ROLE") String role) {

        checkAdmin(role);

        Claim claim =
                claimRepo.findById(id)
                        .orElse(null);

        if (claim == null) {

            return new ApiResponse<>(
                    false,
                    "Claim Not Found",
                    null
            );
        }

        claim.setStatus("APPROVED");

        Claim updatedClaim =
                claimRepo.save(claim);

        return new ApiResponse<>(
                true,
                "Claim Approved Successfully",
                updatedClaim
        );
    }

    // Reject Claim
    @PutMapping("/claim/reject/{id}")
    public ApiResponse<?> rejectClaim(
            @PathVariable Long id,
            @RequestHeader("X-ROLE") String role) {

        checkAdmin(role);

        Claim claim =
                claimRepo.findById(id)
                        .orElse(null);

        if (claim == null) {

            return new ApiResponse<>(
                    false,
                    "Claim Not Found",
                    null
            );
        }

        claim.setStatus("REJECTED");

        Claim updatedClaim =
                claimRepo.save(claim);

        return new ApiResponse<>(
                true,
                "Claim Rejected Successfully",
                updatedClaim
        );
    }

    // Delete User
    @DeleteMapping("/user/{id}")
    public ApiResponse<String> deleteUser(
            @PathVariable Long id,
            @RequestHeader("X-ROLE") String role) {

        checkAdmin(role);

        userRepo.deleteById(id);

        return new ApiResponse<>(
                true,
                "User Deleted Successfully",
                null
        );
    }
}