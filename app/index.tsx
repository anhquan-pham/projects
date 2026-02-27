import {
  Text,
  TextInput,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <LinearGradient
      colors={["#1a1230", "#3b1f6b", "#4c2a85"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollViewContent}>
          <View style={styles.header}>
            <Text style={styles.title}>REMINDER APP</Text>
          </View>
          <View style={styles.inputRow}>
            <TextInput
              style={[styles.input, styles.leftInput]}
              placeholder="Reminder"
              placeholderTextColor="#5b5b5b"
            />
            <TextInput
              style={[styles.input, styles.rightInput]}
              placeholder="Date (DD-MM-YYYY)"
              placeholderTextColor="#5b5b5b"
            />
          </View>
          <View style={styles.submitContainer}>
            <TouchableOpacity style={styles.submitButton}>
              <Text style={styles.submitText}>ADD</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    alignItems: "center",
    marginTop: 10,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  scrollViewContent: {
    flexGrow: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    paddingTop: 16,
    width: "100%",
  },
  inputRow: {
    flexDirection: "row",
    gap: 8,
    width: "100%",
    paddingHorizontal: 10,
    marginTop: 20,
  },
  input: {
    backgroundColor: "#ecf0d6",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  leftInput: {
    flex: 2,
    textAlign: "left",
  },
  rightInput: {
    flex: 1,
    textAlign: "right",
  },
  card: {
    backgroundColor: "#002c66",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#ffffff",
  },
  cardDue: {
    fontSize: 14,
    color: "#ffffff",
    marginTop: 4,
  },
  submitContainer: {
    width: "100%",
    alignItems: "center",
    paddingTop: 15,
  },
  submitButton: {
    backgroundColor: "#8B5cf6",
    borderRadius: 10,
    paddingHorizontal: 40,
    paddingVertical: 10,
  },
  submitText: {
    color: "#ffffff",
    fontWeight: "bold",
    fontSize: 24,
  },
});
