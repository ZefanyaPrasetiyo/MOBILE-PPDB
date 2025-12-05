import { View, Text, ScrollView, TouchableOpacity, Linking, StyleSheet } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';

export default function Panduan() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
    
      {/* Intro Card */}
      <View style={styles.card}>
        <Text style={styles.title}>Panduan PPDB</Text>
        <Text style={styles.paragraph}>
          Penerimaan Peserta Didik Baru (PPDB) dapat dilakukan dengan mudah apabila
          calon pendaftar mengikuti setiap langkah dengan benar. Berikut adalah
          panduan lengkap dan modern untuk membantu kamu menyelesaikan proses
          pendaftaran dengan lancar.
        </Text>
      </View>

      {/* STEP 1 */}
      <View style={styles.card}>
        <View style={styles.titlelangkah}>
          <AntDesign name="user-add" size={24} style={styles.icon} />
          <Text style={styles.sectionTitle}>Buat Akun — Email atau NISN</Text>
        </View>

        <Text style={styles.paragraph}>
          Langkah pertama adalah membuat akun pada sistem PPDB.
        </Text>

        <View style={styles.list}>
          <Text style={styles.listItem}>• Daftarkan diri menggunakan email aktif atau NISN.</Text>
          <Text style={styles.listItem}>• Simpan username & password di tempat yang aman.</Text>
        </View>
      </View>

      {/* STEP 2 */}
      <View style={styles.card}>
        <View style={styles.titlelangkah}>
          <AntDesign name="idcard" size={24} style={styles.icon} />
          <Text style={styles.sectionTitle}>Lengkapi Data Diri</Text>
        </View>

        <Text style={styles.paragraph}>
          Setelah memiliki akun, isi seluruh data diri dengan benar.
        </Text>

        <View style={styles.list}>
          <Text style={styles.listItem}>• Isi nama lengkap, alamat, dan asal sekolah.</Text>
          <Text style={styles.listItem}>• NISN & tanggal lahir harus sesuai dokumen resmi.</Text>
        </View>
      </View>

      {/* STEP 3 */}
      <View style={styles.card}>
        <View style={styles.titlelangkah}>
          <AntDesign name="upload" size={24} style={styles.icon} />
          <Text style={styles.sectionTitle}>Unggah Dokumen</Text>
        </View>

        <Text style={styles.paragraph}>
          Dokumen merupakan syarat wajib untuk diverifikasi.
        </Text>

        <View style={styles.list}>
          <Text style={styles.listItem}>• Format file: JPG, PNG, PDF.</Text>
          <Text style={styles.listItem}>• Maksimal ukuran: 2MB.</Text>
          <Text style={styles.listItem}>• Nama dokumen harus sesuai identitas.</Text>
        </View>
      </View>

      {/* STEP 4 */}
      <View style={styles.card}>
        <View style={styles.titlelangkah}>
          <AntDesign name="appstore" size={24} style={styles.icon} />
          <Text style={styles.sectionTitle}>Pilih Jurusan & Jalur</Text>
        </View>

        <Text style={styles.paragraph}>
          Sesuaikan pilihan dengan minat dan kemampuanmu.
        </Text>

        <View style={styles.list}>
          <Text style={styles.listItem}>• Zonasi</Text>
          <Text style={styles.listItem}>• Prestasi</Text>
          <Text style={styles.listItem}>• Afirmasi</Text>
        </View>
      </View>

      {/* STEP 5 */}
      <View style={styles.card}>
        <View style={styles.titlelangkah}>
          <AntDesign name="credit-card" size={24} style={styles.icon} />
          <Text style={styles.sectionTitle}>Pembayaran Administrasi</Text>
        </View>

        <Text style={styles.paragraph}>
          Beberapa sekolah mewajibkan pembayaran administrasi.
        </Text>

        <View style={styles.list}>
          <Text style={styles.listItem}>• Unggah bukti pembayaran jika diminta.</Text>
          <Text style={styles.listItem}>• Simpan nomor transaksi untuk verifikasi.</Text>
        </View>
      </View>

      {/* STEP 6 */}
      <View style={styles.card}>
        <View style={styles.titlelangkah}>
          <AntDesign name="check-circle" size={24} style={styles.icon} />
          <Text style={styles.sectionTitle}>Verifikasi & Pengumuman</Text>
        </View>

        <Text style={styles.paragraph}>
          Setelah data lengkap, tim PPDB melakukan verifikasi.
        </Text>

        <View style={styles.list}>
          <Text style={styles.listItem}>• Pantau status di dashboard.</Text>
          <Text style={styles.listItem}>• Cek email untuk info lanjutan.</Text>
        </View>
      </View>

      {/* CTA */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => Linking.openURL("/user/ppdb")}
      >
        <Text style={styles.buttonText}>Daftar Sekarang</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const BLUE = "#173E67";

const styles = StyleSheet.create({
  container: {
    padding: 10,
    paddingVertical: 20,
  },
  card: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 14,
    elevation: 8,
    marginBottom: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: BLUE,
    marginBottom: 10,
  },
  paragraph: {
    fontSize: 15,
    color: "#444",
    marginBottom: 16,
    lineHeight: 22,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: BLUE,
    marginBottom: 6,
  },
  list: {
    marginTop: 8,
    paddingLeft: 10,
  },
  listItem: {
    fontSize: 15,
    color: "#444",
    marginBottom: 4,
  },
  button: {
    backgroundColor: BLUE,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  titlelangkah: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  icon: {
    color: BLUE,
  },
});
