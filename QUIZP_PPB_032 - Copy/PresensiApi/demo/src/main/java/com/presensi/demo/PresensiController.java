package com.presensi.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/presensi")
@CrossOrigin(origins = "*")
public class PresensiController {
    @Autowired
    private PresensiRepository repository;

    // tambahkan ini: supaya bisa buka http://localhost:9090/api/presensi langsung
    @GetMapping
    public java.util.List<Presensi> getAll() {
        return repository.findAll();
    }

    // Untuk melihat detail satu data berdasarkan ID (Akses: /api/presensi/1)
    @GetMapping("/{id}")
    public ResponseEntity<Presensi> getById(@PathVariable Long id) {
        return repository.findById(id)
                .map(p -> ResponseEntity.ok(p))
                .orElse(ResponseEntity.notFound().build());
    }

    // Get dengan pagination (untuk unlimited scrolling di mobile)
    @GetMapping("/history/{nim}")
    public Page<Presensi> getHistory(
        @PathVariable String nim,
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size) {
            Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
            return repository.findByNimMhs(nim, pageable);
        }

        // post: simpn absensi baru
        @PostMapping
        public Presensi savePresensi(@RequestBody Presensi presensi) {
            return repository.save(presensi);
        }

        @PutMapping("/{id}")
        public ResponseEntity<Presensi> updatePresensi(@PathVariable Long id, @RequestBody Presensi details) {
            return repository.findById(id).map(p -> {
                p.setStatus(details.getStatus());;
                p.setJamPresensi(details.getJamPresensi());
                return ResponseEntity.ok(repository.save(p));
            }).orElse(ResponseEntity.notFound().build());
        }
}