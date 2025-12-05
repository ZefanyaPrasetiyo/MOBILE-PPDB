import { View, Text, Image, StyleSheet, Pressable } from "react-native";

export default function BannerPPDB() {
  return (
    <View style={styles.container}>
      <View style={styles.grid}>
        {/* Bagian Text */}
        <View style={styles.left}>
          <View style={styles.promoTag}>
            <Text style={styles.promoText}>Promo Gelombang Awal!</Text>
          </View>

          <Text style={styles.title}>PPDB 2025 Resmi Dibuka</Text>

          <Text style={styles.subtitle}>
            Daftar sekarang dan nikmati{" "}
            <Text style={styles.highlight}>diskon hingga 30%</Text> untuk
            pendaftaran gelombang pertama.{"\n"}
            Kuota sangat terbatas!
          </Text>

          {/* Box 30% */}
          <View style={styles.discountBox}>
            <Text style={styles.discount}>30%</Text>
            <Text style={styles.discountDesc}>
              Potongan biaya pendaftaran{"\n"}khusus gelombang awal
            </Text>
          </View>

          <Pressable style={({ pressed }) => [
              styles.button,
              pressed && { transform: [{ scale: 0.97 }] }
            ]}>
            <Text style={styles.buttonText}>Daftar Sekarang</Text>
          </Pressable>
        </View>

        {/* Gambar */}
        <View style={styles.imageWrapper}>
          <Image
            source={require("../assets/images/vector/bannervector.png")}
            style={styles.image}
            resizeMode="contain"
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#eaf3ff",
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#c6ddff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 6,
  },

  grid: {
    flexDirection: "column",
    gap: 20,
  },

  left: {
    flex: 1,
    gap: 14,
  },

  promoTag: {
    alignSelf: "flex-start",
    backgroundColor: "#13314f",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    elevation: 4,
  },
  promoText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
  },

  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#111",
  },

  subtitle: {
    fontSize: 16,
    lineHeight: 22,
    color: "#444",
  },

  highlight: {
    color: "#13314f",
    fontWeight: "700",
  },

  discountBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    elevation: 5,
    gap: 12,
  },

  discount: {
    fontSize: 36,
    fontWeight: "900",
    color: "#13314f",
  },

  discountDesc: {
    fontSize: 13,
    color: "#333",
  },

  button: {
    backgroundColor: "#1a73e8",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    shadowColor: "#1a73e8",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
    alignSelf: "flex-start",
  },

  buttonText: {
    color: "#13314f",
    fontSize: 16,
    fontWeight: "600",
  },

  imageWrapper: {
    width: "100%",
    height: 200,
    borderRadius: 20,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
  },
});
