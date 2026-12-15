package com.Kode.Lost.Found.repository;

import com.Kode.Lost.Found.model.FoundItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FoundItemRepository extends JpaRepository<FoundItem, Long> {
    List<FoundItem>
    findByItemNameContainingIgnoreCaseOrCategoryContainingIgnoreCaseOrLocationContainingIgnoreCase(
            String ItemName,
            String category,
            String location
    );
}
