package com.Kode.Lost.Found.controller;

import com.Kode.Lost.Found.dto.FoundItemRequest;
import com.Kode.Lost.Found.model.FoundItem;
import com.Kode.Lost.Found.repository.FoundItemRepository;
import com.Kode.Lost.Found.service.FoundItemService;
import com.Kode.Lost.Found.util.ApiResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/found")
public class FoundItemController {

    @Autowired
    private FoundItemRepository foundItemRepository;

    // Add Found Item
    @PostMapping("/add")
    public ApiResponse<FoundItem> addFoundItem(
            @RequestBody FoundItemRequest request) {

        FoundItem item = new FoundItem();

        item.setItemName(request.getItemName());
        item.setDescription(request.getDescription());
        item.setCategory(request.getCategory());
        item.setLocation(request.getLocation());
        item.setDate(request.getDate());

        FoundItem savedItem =
                foundItemRepository.save(item);

        return new ApiResponse<>(
                true,
                "Found Item Added Successfully",
                savedItem
        );
    }

    // Get All Found Items
    @GetMapping("/all")
    public ApiResponse<List<FoundItem>> getAllItems() {

        List<FoundItem> items =
                foundItemRepository.findAll();

        return new ApiResponse<>(
                true,
                "All Found Items",
                items
        );
    }

    // Get Item By Id
    @GetMapping("/{id}")
    public ApiResponse<?> getItemById(
            @PathVariable Long id) {

        FoundItem item =
                foundItemRepository.findById(id)
                        .orElse(null);

        if (item == null) {

            return new ApiResponse<>(
                    false,
                    "Item Not Found",
                    null
            );
        }

        return new ApiResponse<>(
                true,
                "Found Item Details",
                item
        );
    }
}