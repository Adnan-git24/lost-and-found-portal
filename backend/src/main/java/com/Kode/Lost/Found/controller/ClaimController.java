package com.Kode.Lost.Found.controller;


import com.Kode.Lost.Found.util.ApiResponse;
import com.Kode.Lost.Found.dto.ClaimRequestDTO;
import com.Kode.Lost.Found.model.Claim;
import com.Kode.Lost.Found.model.FoundItem;
import com.Kode.Lost.Found.model.LostItem;
import com.Kode.Lost.Found.repository.ClaimRepository;
import com.Kode.Lost.Found.repository.FoundItemRepository;
import com.Kode.Lost.Found.repository.LostItemRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/claim")
public class ClaimController {

    @Autowired
    private ClaimRepository claimRepository;

    @Autowired
    private LostItemRepository lostItemRepository;

    @Autowired
    private FoundItemRepository foundItemRepository;

    // Create Claim
    @PostMapping("/create")
    public ApiResponse<?> createClaim(
            @RequestBody ClaimRequestDTO request) {

        // Find Lost Item
        LostItem lostItem =
                lostItemRepository.findById(
                        request.getLostItemId()
                ).orElse(null);

        // Find Found Item
        FoundItem foundItem =
                foundItemRepository.findById(
                        request.getFoundItemId()
                ).orElse(null);

        // Validation
        if (lostItem == null || foundItem == null) {

            return new ApiResponse<>(
                    false,
                    "Lost Item or Found Item Not Found",
                    null
            );
        }

        // Create Claim
        Claim claim = new Claim();

        claim.setClaimantName(
                request.getClaimantName()
        );

        claim.setColor(
                request.getColor()
        );

        claim.setBrand(
                request.getBrand()
        );

        claim.setUniqueMark(
                request.getUniqueMark()
        );

        claim.setDescription(
                request.getDescription()
        );

        // Default status
        claim.setStatus("PENDING");

        claim.setLostItem(lostItem);

        claim.setFoundItem(foundItem);

        // Save Claim
        Claim savedClaim =
                claimRepository.save(claim);

        return new ApiResponse<>(
                true,
                "Claim Request Submitted Successfully",
                savedClaim
        );
    }

    // Get All Claims
    @GetMapping("/all")
    public ApiResponse<List<Claim>> getAllClaims() {

        List<Claim> claims =
                claimRepository.findAll();

        return new ApiResponse<>(
                true,
                "All Claims",
                claims
        );
    }

    // Get Claim By Id
    @GetMapping("/{id}")
    public ApiResponse<?> getClaimById(
            @PathVariable Long id) {

        Claim claim =
                claimRepository.findById(id)
                        .orElse(null);

        if (claim == null) {

            return new ApiResponse<>(
                    false,
                    "Claim Not Found",
                    null
            );
        }

        return new ApiResponse<>(
                true,
                "Claim Details",
                claim
        );
    }

    // Approve Claim
    @PutMapping("/approve/{id}")
    public ApiResponse<?> approveClaim(
            @PathVariable Long id) {

        Claim claim =
                claimRepository.findById(id)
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
                claimRepository.save(claim);

        return new ApiResponse<>(
                true,
                "Claim Approved Successfully",
                updatedClaim
        );
    }

    // Reject Claim
    @PutMapping("/reject/{id}")
    public ApiResponse<?> rejectClaim(
            @PathVariable Long id) {

        Claim claim =
                claimRepository.findById(id)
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
                claimRepository.save(claim);

        return new ApiResponse<>(
                true,
                "Claim Rejected Successfully",
                updatedClaim
        );
    }
}