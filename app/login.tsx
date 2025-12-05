import { router } from "expo-router";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import Feather from '@expo/vector-icons/Feather';

export default function LoginScreen() {
  const [email, setEmail] = useState();
  const [password, setPassword] = useState();

  const handleLogin = () => {
    const data = { Email: email, Password: password };
    console.log("user:", data);
    router.replace("/(tabs)");
  };

  return (
    <View style={styles.wrapper}>

      {/* BACK BUTTON */}
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
       <Feather name="arrow-left" size={24} color="white" />
      </TouchableOpacity>

      {/* LOGO */}
      <View style={styles.logoContainer}>
        <Image
          source={require("@/assets/images/logotb.png")}
          style={styles.logo}
        />
        <Text style={styles.logoText}>Smk Taruna Bhakti</Text>
      </View>

      {/* FORM */}
      <View style={styles.formCard}>
        <Text style={styles.title}>Ayo Masuk</Text>
        <Text style={styles.subtitle}>
          Silakan masuk ke akun Anda untuk mendapatkan informasi lebih lanjut.
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#868686"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#868686"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Masuk</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.replace("/register")}>
          <Text style={styles.registerText}>
            Belum punya akun?
            <Text style={styles.registerHighlight}> Daftar</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const PRIMARY = "#173E67";

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: PRIMARY,
    justifyContent: "flex-end",
  },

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
    top: 110,
    width: "100%",
    alignItems: "center",
  },

  logo: {
    width: 95,
    height: 95,
    resizeMode: "contain",
    marginBottom: 8,
  },

  logoText: {
    fontSize: 20,
    fontWeight: "700",
    color: "white",
    letterSpacing: 0.5,
  },

  formCard: {
    backgroundColor: "#fff",
    paddingHorizontal: 28,
    paddingVertical: 40,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    elevation: 8,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#1A2530",
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 15,
    color: "#666",
    marginBottom: 28,
  },

  input: {
    height: 52,
    backgroundColor: "#F3F3F3",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 14,
  },

  button: {
    height: 50,
    backgroundColor: PRIMARY,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },

  buttonText: {
    color: "white",
    fontSize: 17,
    fontWeight: "600",
  },

  registerText: {
    marginTop: 18,
    color: "#555",
    textAlign: "center",
  },

  registerHighlight: {
    color: PRIMARY,
    fontWeight: "700",
  },
});
