import { useEffect, useRef } from "react";
import { View, Text, Animated, StyleSheet } from "react-native";
import LottieView from "lottie-react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const anim = useRef(null);
  const router = useRouter();
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // fade in text
    Animated.timing(fade, {
      toValue: 1,
      duration: 2000,
      useNativeDriver: true,
    }).start();

    // pindah halaman sesudah selesai
    setTimeout(() => {
      router.replace("welcomescreen");
    }, 3000);
  }, []);

  return (
    <View style={styles.container}>
      <View>
        <LottieView
          autoPlay
          loop={false}
          ref={anim}
          source={require("../../assets/lotties/Educatin.json")}
          style={{ width: 230, height: 230 }}
        />
      </View>

      {/* Text */}
      <Animated.View style={{ opacity: fade }}>
        <Text style={styles.title}>PPDB ONLINE</Text>
        <Text style={styles.subtitle}>SMK Taruna Bhakti</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f4f6ff",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#13314f",
    textAlign: "center",
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    marginTop: 4,
    color: "#13314f",
    textAlign: "center",
    letterSpacing: 0.5,
  },
});
