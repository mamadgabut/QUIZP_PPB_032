import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HistoryScreen({ navigation }) {
  const [dataLaporan, setDataLaporan] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // 1. Helper untuk menentukan warna kategori
  const getKategoriColor = (kat) => {
    switch (kat) {
      case "Fasilitas": return "#D4A017"; // Kuning
      case "Kebersihan": return "green";
      case "Keamanan": return "blue";
      case "Layanan Petugas": return "orange";
      case "Kendala Mesin": return "red";
      default: return "black";
    }
  };

  // 2. Simulasi Fungsi ambil data dummy (API Simulation)
  const fetchLaporanData = (isInitial = false) => {
    if (isLoading) return;
    setIsLoading(true);

    setTimeout(() => {
      const kategoriList = ["Fasilitas", "Kebersihan", "Keamanan", "Layanan Petugas", "Kendala Mesin", "Lainnya"];
      const currentData = isInitial ? [] : dataLaporan;
      const startIdx = currentData.length;
      
      const newItems = [];
      for (let i = 1; i <= 10; i++) {
        const randomKat = kategoriList[Math.floor(Math.random() * kategoriList.length)];
        newItems.push({
          id: (startIdx + i).toString(),
          namaPelapor: `User Pelapor #${startIdx + i}`,
          idKereta: `KAI-${100 + startIdx + i}`,
          kategori: randomKat,
          tanggal: "2024-05-20",
          deskripsi: "Ini adalah deskripsi dummy untuk laporan kendala yang dialami oleh penumpang.",
        });
      }

      if (isInitial) {
        setDataLaporan(newItems);
      } else {
        setDataLaporan([...dataLaporan, ...newItems]);
      }

      setIsLoading(false);
      setIsRefreshing(false);
    }, 1500);
  };

  useEffect(() => {
    fetchLaporanData(true);
  }, []);

  const onRefresh = () => {
    setIsRefreshing(true);
    fetchLaporanData(true);
  };

  const handleLoadMore = () => {
    if (dataLaporan.length >= 10 && !isLoading) {
      fetchLaporanData(false);
    }
  };

  // 3. Render Item List
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.itemCard}
      onPress={() => navigation.navigate("Detail", { data: item })}
    >
      <View style={{ flex: 1 }}>
        <Text style={styles.namaPelapor}>{item.namaPelapor}</Text>
        <Text style={styles.idKereta}>{item.idKereta} • {item.tanggal}</Text>
      </View>
      
      <View style={styles.kategoriWrapper}>
        <Text style={[styles.kategoriText, { color: getKategoriColor(item.kategori) }]}>
          {item.kategori}
        </Text>
        <MaterialIcons name="chevron-right" size={20} color="#999" />
      </View>
    </TouchableOpacity>
  );

  const renderFooter = () => {
    if (!isLoading || isRefreshing) return null;
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#0056A0" />
        <Text style={styles.loaderText}>Memuat laporan lama...</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Riwayat Laporan</Text>
      </View>

      <FlatList
        data={dataLaporan}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshing={isRefreshing}
        onRefresh={onRefresh}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={
          !isLoading && <Text style={styles.emptyText}>Tidak ada riwayat laporan.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f8f9fa" },
  header: { padding: 20, backgroundColor: "white", borderBottomWidth: 1, borderBottomColor: "#eee" },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#0056A0" },
  listContent: { padding: 15 },
  itemCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    backgroundColor: "white",
    marginBottom: 12,
    borderRadius: 12,
    // Shadow
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  namaPelapor: { fontSize: 16, fontWeight: "bold", color: "#333" },
  idKereta: { fontSize: 12, color: "#777", marginTop: 4 },
  kategoriWrapper: { flexDirection: "row", alignItems: "center" },
  kategoriText: { 
    fontSize: 13, 
    fontWeight: "bold", 
    marginRight: 4,
    textAlign: "right" 
  },
  footerLoader: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
  },
  loaderText: { marginLeft: 8, fontSize: 12, color: "#666" },
  emptyText: { textAlign: "center", marginTop: 50, color: "#999" },
});