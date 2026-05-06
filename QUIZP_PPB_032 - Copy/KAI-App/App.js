import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createDrawerNavigator } from "@react-navigation/drawer";

// Import file yang tadi dibuat
import Dashboard from "./Dashboard";
import FormLaporan from "./FormLaporan";
import ListRiwayat from "./ListRiwayat";

const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Gabungkan Dashboard & FormLaporan ke dalam Tab
function TabNavigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen name="FormLaporan" component={FormLaporan} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator>
        {/* Menu Utama yang isinya Tab (Dashboard & FormLaporan) */}
        <Drawer.Screen 
          name="HomeBase" 
          component={TabNavigator} 
          options={{ drawerLabel: "Dashboard & Form" }} 
        />
        
        {/* Menu Drawer untuk ListRiwayat */}
        <Drawer.Screen 
          name="ListRiwayat" 
          component={ListRiwayat} 
          options={{ drawerLabel: "Riwayat Laporan" }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
