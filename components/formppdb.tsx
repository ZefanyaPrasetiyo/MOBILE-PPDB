import { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import * as DocumentPicker from "expo-document-picker";

export default function PpdbRegisterExpo() {
  const [metode, setMetode] = useState("lunas");
  const [files, setFiles] = useState({
    ijazah: "",
    akta: "",
    kk: "",
    foto: "",
    rapor: "",
    sk_nilai: "",
    pembayaran: "",
    cicilan2: "",
    cicilan3: ""
  });

  const pickFile = async (field) => {
    const result = await DocumentPicker.getDocumentAsync();
    if (result.assets) {
      setFiles({ ...files, [field]: result.assets[0].name });
    }
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Formulir Pendaftaran PPDB</Text>
        <Text style={styles.subtitle}>Lengkapi data dan upload berkas yang dibutuhkan</Text>
      </View>

      {/* CARD FORM */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Upload Berkas Persyaratan</Text>

        <FileInput label="Ijazah / SKL" value={files.ijazah} onPress={() => pickFile("ijazah")} />
        <FileInput label="Akta Kelahiran" value={files.akta} onPress={() => pickFile("akta")} />
        <FileInput label="Kartu Keluarga" value={files.kk} onPress={() => pickFile("kk")} />
        <FileInput label="Foto" value={files.foto} onPress={() => pickFile("foto")} />
        <FileInput label="Rapor" value={files.rapor} onPress={() => pickFile("rapor")} />
        <FileInput label="Surat Ket. Nilai" value={files.sk_nilai} onPress={() => pickFile("sk_nilai")} />
      </View>

      {/* PILIH JURUSAN */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Pilih Jurusan</Text>

        <TouchableOpacity style={styles.selectBox}>
          <Text style={styles.selectText}>Pilih jurusan...</Text>
        </TouchableOpacity>
      </View>

      {/* METODE PEMBAYARAN */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Metode Pembayaran</Text>

        <FileInput label="Bukti Pembayaran (Lunas / Cicilan 1)" value={files.pembayaran} onPress={() => pickFile("pembayaran")} />

        <View style={styles.radioGroup}>
          <Radio label="Lunas" selected={metode === "lunas"} onPress={() => setMetode("lunas")} />
          <Radio label="Cicilan" selected={metode === "cicil"} onPress={() => setMetode("cicil")} />
        </View>
      </View>

      {/* CICILAN TAMBAHAN */}
      {metode === "cicil" && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Bukti Cicilan Tambahan</Text>

          <FileInput label="Cicilan 2" value={files.cicilan2} onPress={() => pickFile("cicilan2")} />
          <FileInput label="Cicilan 3" value={files.cicilan3} onPress={() => pickFile("cicilan3")} />
        </View>
      )}

      {/* SUBMIT BUTTON */}
      <TouchableOpacity style={styles.submitButton}>
        <Text style={styles.submitText}>Kirim Pendaftaran</Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

/* ======================= COMPONENT FILE INPUT ======================= */
function FileInput({ label, value, onPress }) {
  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.label}>{label}</Text>

      <View style={styles.fileRow}>
        <TouchableOpacity style={styles.fileButton} onPress={onPress}>
          <Text style={styles.fileButtonText}>Pilih File</Text>
        </TouchableOpacity>
        <Text style={styles.fileName}>{value || "Belum ada file"}</Text>
      </View>
    </View>
  );
}

/* ======================= COMPONENT RADIO ======================= */
function Radio({ label, selected, onPress }) {
  return (
    <TouchableOpacity style={styles.radioItem} onPress={onPress}>
      <View style={[styles.radioCircle, selected && styles.radioSelected]} />
      <Text style={styles.radioLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

/* ======================= STYLES ======================= */
const BLUE = "#13314f";

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f6f8fa",
  },
  header: {
    marginBottom: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: BLUE,
  },
  subtitle: {
    marginTop: 6,
    color: "#4A88C7",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: BLUE,
    marginBottom: 14,
  },
  selectBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
  },
  selectText: {
    color: "#666",
  },
  label: {
    fontWeight: "600",
    marginBottom: 6,
    color: BLUE,
  },
  fileRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  fileButton: {
    backgroundColor: BLUE,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
  },
  fileButtonText: {
    color: "white",
    fontWeight: "600",
  },
  fileName: {
    color: "#555",
    fontStyle: "italic",
    flexShrink: 1,
  },
  radioGroup: {
    flexDirection: "row",
    gap: 20,
    marginTop: 10,
  },
  radioItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: BLUE,
  },
  radioSelected: {
    backgroundColor: BLUE,
  },
  radioLabel: {
    color: BLUE,
    fontSize: 15,
  },
  submitButton: {
    backgroundColor: BLUE,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  submitText: {
    color: "white",
    fontSize: 17,
    fontWeight: "700",
  },
});
