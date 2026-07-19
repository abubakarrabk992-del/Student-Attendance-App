import { FlatList, StyleSheet, Text, View } from "react-native";
import { useAttendance } from "../context";

export default function RecordsScreen() {
  const { attendanceRecords } = useAttendance();
  const dates = Object.keys(attendanceRecords);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Attendance Records</Text>
      {dates.length === 0 ? (
        <Text style={styles.info}>No records found.</Text>
      ) : null}
      <FlatList
        data={dates}
        keyExtractor={(item) => item}
        renderItem={({ item: date }) => (
          <View style={styles.dateBlock}>
            <Text style={styles.dateHeader}>{date}</Text>
            {Object.entries(attendanceRecords[date]).map(
              ([student, status], studentIndex) => (
                <Text key={student} style={styles.recordText}>
                  {studentIndex + 1}. {student}:{" "}
                  <Text
                    style={
                      status === "Present" ? styles.present : styles.absent
                    }
                  >
                    {status}
                  </Text>
                </Text>
              ),
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  info: { color: "#666" },
  dateBlock: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
  },
  dateHeader: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },
  recordText: { fontSize: 14, marginLeft: 10, marginVertical: 2 },
  present: { color: "green", fontWeight: "bold" },
  absent: { color: "red", fontWeight: "bold" },
});
