package com.Kode.Lost.Found.repository;


import com.Kode.Lost.Found.model.Claim;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClaimRepository
        extends JpaRepository<Claim, Long> {

}
