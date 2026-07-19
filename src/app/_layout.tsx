import { Tabs } from "expo-router";
import { AttendanceProvider } from "../context";

export default function Layout() {
  return (
    <AttendanceProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: "#007AFF",
          headerStyle: { backgroundColor: "#007AFF" },
          headerTintColor: "#fff",
        }}
      >
        <Tabs.Screen name="index" options={{ title: "Register" }} />
        <Tabs.Screen name="attendance" options={{ title: "Mark Daily" }} />
        <Tabs.Screen name="records" options={{ title: "Records" }} />
      </Tabs>
    </AttendanceProvider>
  );
}
