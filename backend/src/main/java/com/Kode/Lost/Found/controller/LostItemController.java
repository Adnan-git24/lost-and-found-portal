package com.Kode.Lost.Found.controller;

import com.Kode.Lost.Found.dto.LostItemRequest;
import com.Kode.Lost.Found.model.LostItem;
import com.Kode.Lost.Found.repository.LostItemRepository;
import com.Kode.Lost.Found.service.LostItemService;
import com.Kode.Lost.Found.util.ApiResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import java.util.List;


@RestController
@RequestMapping("/lost")
public class LostItemController {

    @Autowired
    LostItemRepository lostItemRepository;

    // Add Lost Item
    @PostMapping("/add")
    public ApiResponse addLostItem(
            @RequestBody LostItemRequest request) {

        LostItem item = new LostItem();

        item.setItemName(request.getItemName());
        item.setDescription(request.getDescription());
        item.setCategory(request.getCategory());
        item.setLocation(request.getLocation());
        item.setDate(request.getDate());



        LostItem savedItem = lostItemRepository.save(item);

        return new ApiResponse<>(
                true,
                "Lost Item Added Successfully",
                savedItem
        );
    }

    // Get All Lost Items
    @GetMapping("/all")
    public ApiResponse getAllLostItems() {

        List<LostItem> items =
                lostItemRepository.findAll();

        return new ApiResponse(
                true,
                "All Lost Items",
                items
        );
    }

    // Get Single Lost Item
    @GetMapping("/{id}")
    public ApiResponse getLostItemById(
            @PathVariable Long id) {

        LostItem item =
                lostItemRepository.findById(id).orElse(null);

        if (item == null) {

            return new ApiResponse(
                    false,
                    "Item Not Found",
                    null
            );
        }

        return new ApiResponse(
                true,
                "Lost Item Found",
                item
        );
    }
}