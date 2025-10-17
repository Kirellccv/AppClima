import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useColorScheme } from "react-native";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: isDarkMode ? "#5bc0be" : "#FF8A3D",
        tabBarInactiveTintColor: isDarkMode ? "#7a8aa0" : "#caa086",
        tabBarStyle: {
          backgroundColor: isDarkMode ? "#1c2541" : "#FFF7F0",
        },
        headerStyle: { backgroundColor: isDarkMode ? "#1c2541" : "#FFF7F0" },
        headerTintColor: isDarkMode ? "#e6f0ff" : "#2d150a",
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Clima",
          tabBarIcon: ({ color, size }) => <Ionicons name="partly-sunny" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="two"
        options={{
          title: "Información",
          tabBarIcon: ({ color, size }) => <Ionicons name="information-circle" color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="three"
        options={{
          title: "Mapa",
          tabBarIcon: ({ color, size }) => <Ionicons name="map" color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
