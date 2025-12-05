import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, Image, StyleSheet } from "react-native";
import Feather from '@expo/vector-icons/Feather';
import { router } from "expo-router";

export default function Register() {
  const PRIMARY = "#173E67";

  return (
    <View style={{ flex: 1, backgroundColor: PRIMARY }}>
      
             <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
       <Feather name="arrow-left" size={24} color="white" />
      </TouchableOpacity>
      {/* Logo Header */}
      <View style={styles.logoContainer}>
        <Image source={require("@/assets/images/logotb.png")} style={styles.logo} />
        <Text style={styles.logoText}>Smk Taruna Bhakti</Text>
      </View>

      {/* White Form Card */}
      <View style={styles.formCard}>
        <ScrollView showsVerticalScrollIndicator={false}>

          <Text style={styles.title}>Formulir PPDB</Text>
          <Text style={styles.subtitle}>Isi data diri dengan lengkap dan benar.</Text>

          <SectionTitle title="Informasi Siswa" color={PRIMARY} />
          <Input label="Nama Lengkap" placeholder="Masukkan nama lengkap" />
          <Input label="Email" placeholder="Masukkan email" />
          <Input label="Password" placeholder="Masukkan password" secure />

          <View style={styles.row}>
            <Input label="NISN" placeholder="Masukkan NISN" flex />
            <Input label="Asal Sekolah" placeholder="Masukkan asal sekolah" flex />
          </View>

          <View style={styles.row}>
            <Input label="Tempat Lahir" placeholder="Masukkan tempat lahir" flex />
            <Input label="Tanggal Lahir" placeholder="2024-01-01" flex />
          </View>

          <Input label="Jenis Kelamin" placeholder="Laki-laki / Perempuan" />
          <Input label="Agama" placeholder="Masukkan agama" />
          <Input label="Alamat Lengkap" placeholder="Masukkan alamat" multiline height={90} />

          <SectionTitle title="Informasi Orang Tua / Wali" color={PRIMARY} />

          <View style={styles.row}>
            <Input label="Nama Orang Tua" placeholder="Masukkan nama orang tua" flex />
            <Input label="Pekerjaan" placeholder="Masukkan pekerjaan" flex />
          </View>

          <View style={styles.row}>
            <Input label="No HP Orang Tua" placeholder="081xxxx" flex />
            <Input label="No HP Calon Siswa" placeholder="081xxxx" flex />
          </View>

          <SectionTitle title="Bukti Pembayaran" color={PRIMARY} />

          <View style={styles.uploadBox}>
            <Text style={{ color: "#555" }}>
              Upload bukti pembayaran sebesar
              <Text style={{ color: PRIMARY, fontWeight: "bold" }}> Rp 250.000</Text>
            </Text>
            <TouchableOpacity style={styles.uploadButton}>
              <Text style={styles.uploadButtonText}>Pilih File</Text>
            </TouchableOpacity>
          </View>

          {/* Agreement */}
          <View style={styles.agreeRow}>
            <View style={styles.checkbox} />
            <Text style={{ flex: 1, color: "#555" }}>
              Saya menyatakan data di atas benar dan menyetujui kebijakan PPDB.
            </Text>
          </View>

          <TouchableOpacity style={styles.submitButton}>
            <Text style={styles.submitText}>Daftar Sekarang</Text>
          </TouchableOpacity>

          <View style={{ height: 40 }} />
        </ScrollView>
      </View>
    </View>
  );
}

function SectionTitle({ title, color }) {
  return (
    <Text style={{ fontSize: 14, fontWeight: "700", marginTop: 20, marginBottom: 10, color }}>
      {title}
    </Text>
  );
}

function Input({ label, placeholder, secure, multiline, height, flex }) {
  return (
    <View style={{ marginBottom: 15, flex: flex ? 1 : undefined }}>
      <Text style={{ marginBottom: 6, fontWeight: "600", color: "#173E67" }}>{label}</Text>
      <TextInput
        placeholder={placeholder}
        secureTextEntry={secure}
        multiline={multiline}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 12,
          backgroundColor: "white",
          height: height || undefined,
          textAlignVertical: multiline ? "top" : "center",
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  backBtn: {
    position: "absolute",
    top: 45,
    left: 20,
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "rgba(255,255,255,0.18)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 20,
  },
  logoContainer: {
    position: "absolute",
    top: 70,
    width: "100%",
    alignItems: "center",
    zIndex: 10,
  },
  logo: {
    width: 90,
    height: 90,
    resizeMode: "contain",
  },
  logoText: {
    fontSize: 20,
    color: "white",
    fontWeight: "700",
    marginTop: 5,
  },

  formCard: {
    flex: 1,
    backgroundColor: "white",
    marginTop: 220,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  title: { fontSize: 26, fontWeight: "bold", color: "#173E67" },
  subtitle: { color: "#555", marginBottom: 20 },

  row: {
    flexDirection: "row",
    gap: 12,
  },

  uploadBox: {
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#FAFAFA",
  },

  uploadButton: {
    marginTop: 12,
    padding: 12,
    backgroundColor: "#173E67",
    borderRadius: 8,
  },

  uploadButtonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "600",
  },

  agreeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },

  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: "#173E67",
    marginRight: 10,
  },

  submitButton: {
    backgroundColor: "#173E67",
    padding: 15,
    borderRadius: 10,
  },

  submitText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});
