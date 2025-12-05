import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import { View, Text, Image } from "react-native";

export function CustomDrawerContent(props) {
  return (
    <DrawerContentScrollView {...props}>

      {/* HEADER SIDEBAR */}
      <View style={{ padding: 20, alignItems: "center" }}>
        <Image
          source={require("@/assets/images/logotb.png")}
          style={{ width: 70, height: 70, marginBottom: 10 }}
          resizeMode="contain"
        />
        <Text style={{ fontSize: 16, fontWeight: "700", color: "#1E293B" }}>
          SMK Taruna Bhakti
        </Text>
      </View>

      {/* GARIS PEMBATAS */}
      <View
        style={{
          height: 1,
          backgroundColor: "#E5E7EB",
          marginHorizontal: 20,
          marginBottom: 40,
        }}
      />

      {/* MAIN MENU */}
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
}
