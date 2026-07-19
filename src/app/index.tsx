import { useState } from "react";
import {
  Button,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useAttendance } from "../context";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const { students, registerStudent } = useAttendance();

  const handleRegister = () => {
    registerStudent(name);
    setName("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register Student</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Student Name"
        value={name}
        onChangeText={setName}
      />
      <Button title="Register" onPress={handleRegister} color="#007AFF" />
      <Text style={styles.subtitle}>
        Registered Students ({students.length}):
      </Text>
      <FlatList
        data={students}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <Text style={styles.item}>
            {index + 1}. {item}
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  subtitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 15,
    borderRadius: 6,
  },
  item: {
    fontSize: 16,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
});
