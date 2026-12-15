package com.Kode.Lost.Found.controller;

import com.Kode.Lost.Found.model.FoundItem;
import com.Kode.Lost.Found.model.LostItem;
import com.Kode.Lost.Found.repository.FoundItemRepository;
import com.Kode.Lost.Found.repository.LostItemRepository;
import com.Kode.Lost.Found.util.ApiResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/match")
@CrossOrigin("*")
public class MatchController {

    @Autowired
    private LostItemRepository lostRepo;

    @Autowired
    private FoundItemRepository foundRepo;

    @GetMapping("/{lostItemId}")
    public ApiResponse<?> findMatches(
            @PathVariable Long lostItemId) {

        LostItem lostItem =
                lostRepo.findById(lostItemId)
                        .orElse(null);

        if (lostItem == null) {

            return new ApiResponse<>(
                    false,
                    "Lost Item Not Found",
                    null
            );
        }

        List<FoundItem> matchedItems =
                foundRepo
                        .findByItemNameContainingIgnoreCaseOrCategoryContainingIgnoreCaseOrLocationContainingIgnoreCase(
                                lostItem.getItemName(),
                                lostItem.getCategory(),
                                lostItem.getLocation()
                        );

        return new ApiResponse<>(
                true,
                "Matched Items Found",
                matchedItems
        );
    }
}