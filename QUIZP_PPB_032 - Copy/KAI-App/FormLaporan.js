import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function FormLaporan() {
  // State untuk form
  const [nama, setNama] = useState("");
  const [idKereta, setIdKereta] = useState("");
  const [kategori, setKategori] = useState("Fasilitas");
  const [deskripsi, setDeskripsi] = useState("");

  // Logika Validasi: Tombol muncul jika deskripsi >= 20 karakter
  const isFormValid = deskripsi.length >= 20;

  const handleKirim = () => {
    Alert.alert("Berhasil", "Laporan Anda telah terkirim!");
    // Reset form setelah kirim
    setNama("");
    setIdKereta("");
    setDeskripsi("");
    setKategori("Fasilitas");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Buat Laporan Kendala</Text>

      {/* Input Nama Pelapor */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Nama Pelapor</Text>
        <TextInput
          style={styles.input}
          placeholder="Masukkan nama lengkap"
          value={nama}
          onChangeText={setNama}
        />
      </View>

      {/* Input ID Kereta */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>ID Kereta</Text>
        <TextInput
          style={styles.input}
          placeholder="Contoh: KAI-123"
          value={idKereta}
          onChangeText={setIdKereta}
        />
      </View>

      {/* Dropdown Kategori Kendala */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Kategori Kendala</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={kategori}
            onValueChange={(itemValue) => setKategori(itemValue)}
          >
            <Picker.Item label="Masalah Fasilitas" value="Fasilitas" />
            <Picker.Item label="Kebersihan" value="Kebersihan" />
            <Picker.Item label="Keamanan" value="Keamanan" />
            <Picker.Item label="Layanan Petugas" value="Layanan" />
            <Picker.Item label="Kendala mesin" value="Kendala mesin" />
            <Picker.Item label="Lainnya" value="Lainnya" />
          </Picker>
        </View>
      </View>

      {/* Input Deskripsi */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Deskripsi Kendala (Min. 20 Karakter)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Ceritakan detail kendala yang dialami..."
          multiline={true}
          numberOfLines={4}
          value={deskripsi}
          onChangeText={setDeskripsi}
        />
        <Text style={styles.charCount}>
          Karakter: {deskripsi.length} / 20
        </Text>
      </View>

      {/* Conditional Rendering: Tombol Kirim hanya muncul jika valid */}
      {isFormValid ? (
        <TouchableOpacity style={styles.button} onPress={handleKirim}>
          <Text style={styles.buttonText}>Kirim Laporan</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.disabledInfo}>
          <Text style={styles.infoText}>
            Tulis minimal 20 karakter untuk mengirim
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  inputGroup: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 5,
    color: "#555",
  },
  input: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top", // Untuk Android agar teks mulai dari atas
  },
  pickerContainer: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
  },
  charCount: {
    fontSize: 12,
    color: "#888",
    marginTop: 5,
    textAlign: "right",
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  disabledInfo: {
    backgroundColor: "#e0e0e0",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 30,
  },
  infoText: {
    color: "#888",
    fontStyle: "italic",
  },
});