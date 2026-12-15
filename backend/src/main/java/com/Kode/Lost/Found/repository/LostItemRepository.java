package com.Kode.Lost.Found.repository;

import com.Kode.Lost.Found.model.LostItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LostItemRepository extends JpaRepository<LostItem, Long> {}