import { Drawer } from "expo-router/drawer";
import Feather from '@expo/vector-icons/Feather';
import { CustomDrawerContent } from "./drawerContent";
import AntDesign from '@expo/vector-icons/AntDesign';

export default function DrawerLayout() {
  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerStyle: {
          backgroundColor: "#ffffff",
          width: 260,
        },
         drawerItemStyle: {
      marginVertical: 5,
    },
        headerStyle: {
          backgroundColor: "#ffffff",
        },
        headerShadowVisible: false,
        drawerActiveBackgroundColor: "#e8f0fe",
        drawerActiveTintColor: "#1a73e8",
        drawerInactiveTintColor: "#374151",
        drawerLabelStyle: {
          fontSize: 15,
        },
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Beranda",
          drawerIcon: ({ color, size }) => <Feather name="home" size={24} color="black" />,
        }}
      />
      <Drawer.Screen
        name="ppdb"
        options={{
          title: "PPDB",
          drawerIcon: ({ color, size }) => <Feather name="book-open" size={size} color={color} />,
        }}
      />

      <Drawer.Screen
        name="panduan"
        options={{
          title: "Panduan",
          drawerIcon: ({ color, size }) => <AntDesign name="credit-card" size={size} color={color} />,
        }}
      />

      <Drawer.Screen
        name="profile"
        options={{
          title: "Profil",
          drawerIcon: ({ color, size }) => <Feather name="user" size={size} color={color} />,
        }}
      />
    </Drawer>
  );
}
