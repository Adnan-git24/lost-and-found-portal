package com.Kode.Lost.Found.service;

import com.Kode.Lost.Found.model.FoundItem;
import com.Kode.Lost.Found.repository.FoundItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FoundItemService {

    @Autowired
    private FoundItemRepository repo;

    public FoundItem save(FoundItem item) {
        return repo.save(item);
    }

    public List<FoundItem> getAll() {
        return repo.findAll();
    }
}
