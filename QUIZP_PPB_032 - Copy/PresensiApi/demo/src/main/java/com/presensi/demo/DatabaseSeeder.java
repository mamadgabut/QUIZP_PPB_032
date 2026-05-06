package com.presensi.demo;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DatabaseSeeder implements CommandLineRunner{

    @Autowired
    private PresensiRepository repository;

    @Override
    public void run(String...args) throws Exception {
        // cek apakah tabel presensi masih kosong?
        if (repository.count() == 0) {
            System.out.println("Tabel keluhan kereta. Sedang meng generate 50 data dummy...");

            List<Presensi> dummyDataList = new ArrayList<>();
            Random random = new Random();

            // Daftar mata kuliah TRPL
            //NamaMk
            String[] KategoriList = {"Fasilitas", "Kebersihan", "Keamanan", "Layanan Petugas", "Kendala Mesin"};
            // kodeMk
            String[] IDKereta = {"CARGO205", "CMRSL201", "CARGO203", "CMRSL204", "CMRSL202"};

            // daftar dosen pengampu (urutannya disesuaikan dengan array mata kuliah di atas)
            // dosen list
            String[] namaPelapor = {"Bpk. Budi", "Ibu Rina", "Bpk. Andi", "Ibu Siti", "Bpk. Joko"};

            // probabilitas status: 70% Present, 15% Absent, 15% Late
            // String[] statusOpsi = {"Present", "Present", "Present", "Present","Present", "Present", "Present", "Absent", "Absent", "Late"};

            LocalDate startDate = LocalDate.of(2026, 4, 26);

            // Generate 50 data untuk NIM: 0920240032
            for (int i = 1; i <= 50; i++) {
                Presensi p = new Presensi();

                // pilih MK secara acak
                int mkIndex = random.nextInt(KategoriList.length);
                p.setKodeMk(IDKereta[mkIndex]);
                p.setCourse(KategoriList[mkIndex]);

                // Tanggal acak (Maju 1-3 hari dari tanggal sebelumnya)
                startDate = startDate.plusDays(random.nextInt(3));
                p.setDate(startDate.format(DateTimeFormatter.ofPattern("yyyy-MM-dd")));

                // jam acak antara 07:00 sampai 15:00
                int jam = 7 + random.nextInt(8);
                int menit = random.nextInt(60);
                int detik = random.nextInt(60);
                LocalTime randomTime = LocalTime.of(jam, menit, detik);
                p.setJamPresensi(randomTime.format(DateTimeFormatter.ofPattern("HH:mm:ss")));

                // pertemuan ke 1 sampai 14 berulang 
                p.setPertemuanKe((i % 14) + 1);

                // Status acak
                // p.setStatus(statusOpsi[random.nextInt(statusOpsi.length)]);

                //NIM mahasiswa
                p.setNimMhs("0920240032");

                // ruangan diacak antara Lab Komputer 1, 2, atau 3
                p.setRuangan("lorong " + (random.nextInt(3) + 1));

                // nama dosen disesuaikan dengan index mata kuliah agar konsisten
                p.setDosenPengampu(namaPelapor[mkIndex]);

                dummyDataList.add(p);
            }

            // simpan sekaligus ke database SQLite (batch Insert)
            repository.saveAll(dummyDataList);

            System.out.println("Berhasil menyimpan 50 data dummy ke database SQLite!");
        } else {
            System.out.println("Data Presensi sudah ada, lewati proses seeding.");
        }
    }
}