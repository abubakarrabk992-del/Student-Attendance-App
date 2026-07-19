import { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAttendance } from "../context";

export default function AttendanceScreen() {
  const { students, saveAttendance } = useAttendance();
  const [todayRecord, setTodayRecord] = useState<Record<string, string>>({});
  const today = new Date().toISOString().split("T")[0];

  const toggleAttendance = (studentName: string) => {
    const currentStatus = todayRecord[studentName];
    let nextStatus = "Present";
    if (currentStatus === "Present") nextStatus = "Absent";
    else if (currentStatus === "Absent") nextStatus = "Present";

    setTodayRecord({ ...todayRecord, [studentName]: nextStatus });
  };

  const handleSave = () => {
    saveAttendance(today, todayRecord);
    alert("Attendance saved successfully for " + today);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mark Daily Attendance ({today})</Text>
      {students.length === 0 ? (
        <Text style={styles.info}>Please register students first.</Text>
      ) : null}
      <FlatList
        data={students}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => {
          const status = todayRecord[item] || "Unmarked";
          return (
            <TouchableOpacity
              style={styles.row}
              onPress={() => toggleAttendance(item)}
            >
              <Text style={styles.name}>
                {index + 1}. {item}
              </Text>
              <Text
                style={[styles.status, styles[status as keyof typeof styles]]}
              >
                {status}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
      <Button
        title="Save Today's Attendance"
        onPress={handleSave}
        disabled={students.length === 0}
        color="#007AFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  info: { color: "#666", marginVertical: 10 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  name: { fontSize: 16 },
  status: { fontSize: 16, fontWeight: "bold" },
  Unmarked: { color: "gray" },
  Present: { color: "green" },
  Absent: { color: "red" },
});
