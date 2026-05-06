package com.presensi.demo;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PresensiRepository extends JpaRepository<Presensi, Long>{
    // Spring data jpa mendukung pageable secara otomatis
    Page<Presensi> findByNimMhs(String nimMhs, Pageable pageable);
}