package com.Kode.Lost.Found.service;

import com.Kode.Lost.Found.model.LostItem;
import com.Kode.Lost.Found.repository.LostItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LostItemService {

    @Autowired
    private LostItemRepository repo;

    public LostItem save(LostItem item) {
        return repo.save(item);
    }

    public List<LostItem> getAll() {
        return repo.findAll();
    }
}