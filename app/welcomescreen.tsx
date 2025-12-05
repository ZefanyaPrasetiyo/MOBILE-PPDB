import { SafeAreaView, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Image } from "expo-image";
import {router } from "expo-router";

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.imageWrapper}>
      <Image
        source={require('../assets/images/lorong.jpg')}
        style={styles.backgroundImage}
        />
        </View>
    <View style={styles.contentBackground}>
      <View style={styles.content}>
        <Text style={styles.title}>Selamat Datang</Text>
        <Text style={styles.subtitle}>Silakan Masuk/Daftar untuk informasi lebih lanjut</Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => router.replace("/register")}
          >
          <Text style={styles.buttonText}>Daftar</Text>
        </TouchableOpacity>
    <View style={{marginTop: 12,}}>
       <TouchableOpacity onPress={() => router.push("/login")}>
  <Text style={styles.Text}>Mulai</Text>
</TouchableOpacity>   
      </View>
          </View>
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  imageWrapper: {
    height: "65%",
    width: "100%",
  },
  backgroundImage: {
    width: "100%",
    height: "100%",
  },
  content: {
    alignItems: "center",
  },
 contentBackground: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    paddingHorizontal: 25,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    marginTop: -20, // efek naik sedikit
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#13314f",
    textAlign: "center",
    marginTop: 10,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 18,
    color: "#13314f",
    textAlign: "center",
    marginTop: 4,
    opacity: 0.9,
  },
  button: {
    marginTop: 20,
    backgroundColor: "#13314f",
    paddingVertical: 14,
    paddingHorizontal: 100,
    borderRadius: 32,
    
    elevation: 6,
    
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  Text: {
    color: "#13314f",
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
});
