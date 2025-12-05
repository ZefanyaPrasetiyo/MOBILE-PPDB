import { View, Text, ScrollView, StyleSheet } from "react-native";

export default function PeriodePendaftaran() {
  return (
    <ScrollView style={styles.container}>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Periode Pendaftaran</Text>
        <Text style={styles.subtitle}>
          Pilih gelombang pendaftaran dan cek total biayanya
        </Text>
      </View>

      {/* Grid */}
      <View style={styles.grid}>

        {/* Gelombang 1 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Gelombang 1</Text>
          <Text style={styles.cardSub}>01 Okt 2025 — 28 Feb 2026</Text>

          <View style={styles.listBox}>
            <Item label="Gedung Sarpras" value="Rp 1.800.000" />
            <Item label="Dana Praktek Siswa" value="Rp 700.000" />
            <Item label="Administrasi & Kegiatan" value="Rp 800.000" />
            <Item label="Seragam Kejuruan & Olahraga" value="Rp 400.000" />
            <Item label="Iuran Juli 2026" value="Rp 600.000" />
          </View>

          <TotalBox title="Total Biaya Pendaftaran" value="Rp 4.300.000" />

          {/* Koperasi */}
          <View style={styles.koperasiBox}>
            <Text style={styles.koperasiTitle}>Pembelian di Koperasi:</Text>

            <Item label="Kemeja Biru" value="Rp 150.000" small />
            <Item label="Seragam Jurusan" value="Rp 150.000" small />
            <Item label="Dasi & Atribut" value="Rp 150.000" small />

            <View style={styles.koperasiTotalRow}>
              <Text style={styles.koperasiTotalLabel}>Total Koperasi</Text>
              <Text style={styles.koperasiTotalValue}>Rp 450.000</Text>
            </View>
          </View>

          <TotalBox title="Total Keseluruhan" value="Rp 4.750.000" large />

          <Catatan />
        </View>

        {/* Gelombang 2 */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Gelombang 2</Text>
          <Text style={styles.cardSub}>01 Mar 2026 — 09 Jul 2026</Text>

          <View style={styles.listBox}>
            <Item label="Gedung Sarpras" value="Rp 1.950.000" />
            <Item label="Dana Praktek Siswa" value="Rp 700.000" />
            <Item label="Administrasi & Kegiatan" value="Rp 800.000" />
            <Item label="Seragam Kejuruan & Olahraga" value="Rp 400.000" />
            <Item label="Iuran Juli 2026" value="Rp 600.000" />
          </View>

          <TotalBox title="Total Biaya Pendaftaran" value="Rp 4.450.000" />

          <View style={styles.koperasiBox}>
            <Text style={styles.koperasiTitle}>Pembelian di Koperasi:</Text>

            <Item label="Kemeja Biru" value="Rp 150.000" small />
            <Item label="Seragam Jurusan" value="Rp 150.000" small />
            <Item label="Dasi & Atribut" value="Rp 150.000" small />

            <View style={styles.koperasiTotalRow}>
              <Text style={styles.koperasiTotalLabel}>Total Koperasi</Text>
              <Text style={styles.koperasiTotalValue}>Rp 450.000</Text>
            </View>
          </View>

          <TotalBox title="Total Keseluruhan" value="Rp 4.900.000" large />

          <Catatan />
        </View>

      </View>
    </ScrollView>
  );
}

/* ======================== SUB COMPONENTS ======================== */

function Item({ label, value, small }) {
  return (
    <View style={[styles.itemRow, small && styles.itemSmall]}>
      <Text style={styles.itemLabel}>{label}</Text>
      <Text style={styles.itemValue}>{value}</Text>
    </View>
  );
}

function TotalBox({ title, value, large }) {
  return (
    <View style={[styles.totalBox, large && styles.totalLarge]}>
      <Text style={styles.totalLabel}>{title}</Text>
      <Text style={styles.totalValue}>{value}</Text>
    </View>
  );
}

function Catatan() {
  return (
    <View style={styles.catatanBox}>
      <Text style={styles.catatanTitle}>Catatan Pembayaran:</Text>

      <Text style={styles.catatanItem}>• Minimal bayar awal: <Text style={styles.bold}>Rp 3.000.000</Text></Text>
      <Text style={styles.catatanItem}>• Pelunasan sampai akhir periode</Text>
      <Text style={styles.catatanItem}>• Formulir Rp 250.000 dibayarkan sebelum mengisi</Text>
      <Text style={styles.catatanItem}>• Rek BSI 7222352643 a.n PPDB SMK TARUNA BHAKTI</Text>
    </View>
  );
}

/* ========================== STYLES ========================== */

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f0f4f9",
    padding: 16,
  },

  header: {
    marginBottom: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#13314f",
  },
  subtitle: {
    marginTop: 6,
    color: "#4A88C7",
  },

  grid: {
    gap: 20,
  },

  card: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 14,
    elevation: 3,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#13314f",
    textAlign: "center",
  },
  cardSub: {
    textAlign: "center",
    color: "#4A88C7",
    marginTop: 4,
  },

  listBox: {
    marginTop: 14,
    gap: 6,
  },

  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  itemSmall: {
    fontSize: 12,
  },
  itemLabel: {
    color: "#173E67",
  },
  itemValue: {
    fontWeight: "700",
    color: "#13314f",
  },

  totalBox: {
    marginTop: 12,
    padding: 12,
    backgroundColor: "#e9f1ff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#bcd6ff",
    flexDirection: "row",
    justifyContent: "space-between",
  },
  totalLarge: {
    padding: 16,
  },
  totalLabel: {
    fontWeight: "700",
    color: "#13314f",
  },
  totalValue: {
    fontWeight: "700",
    color: "#13314f",
  },

  koperasiBox: {
    backgroundColor: "#e9f1ff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#bcd6ff",
    marginTop: 16,
  },
  koperasiTitle: {
    fontWeight: "700",
    color: "#13314f",
    marginBottom: 8,
  },
  koperasiTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    paddingTop: 6,
    borderTopWidth: 1,
    borderColor: "#bcd6ff",
  },
  koperasiTotalLabel: {
    fontWeight: "700",
    color: "#173E67",
  },
  koperasiTotalValue: {
    fontWeight: "700",
    color: "#173E67",
  },

  catatanBox: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#dcdfe3",
    borderRadius: 12,
    padding: 14,
    marginTop: 16,
  },
  catatanTitle: {
    fontWeight: "700",
    marginBottom: 6,
    color: "#13314f",
  },
  catatanItem: {
    color: "#173E67",
    marginBottom: 3,
  },
  bold: {
    fontWeight: "700",
  },
});
