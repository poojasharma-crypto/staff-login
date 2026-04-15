import React, { useState } from "react";
import { Dropdown } from "react-native-element-dropdown";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import DateTimePicker from "@react-native-community/datetimepicker";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function ApplyLeave() {
  const router = useRouter();

  const [fromDate, setFromDate] = useState(new Date());
  const [toDate, setToDate] = useState(new Date());
  const [reason, setReason] = useState("");
  const [leaveType, setLeaveType] = useState(null);

  const [showFrom, setShowFrom] = useState(false);
  const [showTo, setShowTo] = useState(false);
  const [loading, setLoading] = useState(false);

  const leaveOptions = [
    { label: "Paid Leave", value: "paid" },
    { label: "Sick Leave", value: "sick" },
    { label: "Casual Leave", value: "casual" },
    { label: "Half Day", value: "half" },
  ];

  const formatDate = (date) => {
    return date.toLocaleDateString("en-GB");
  };

  // ✅ SUBMIT FUNCTION
  const handleSubmit = async () => {
    if (!leaveType || !reason) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      // ✅ get user_id safely
      const storedUserId = await AsyncStorage.getItem("user_id");

      const payload = {
        user_id: storedUserId || 1, // fallback (avoid null issue)
        leave_type: leaveType,
        start_date: fromDate.toISOString().split("T")[0],
        end_date: toDate.toISOString().split("T")[0],
        reason: reason,
        status: "pending",
      };

      const res = await axios.post(
        `${process.env.EXPO_PUBLIC_API_URL}/api/leave_request`,
        payload
      );

      console.log("API RESPONSE:", res.data);

      // ✅ FIXED CONDITION
      if (res?.data?.success === true) {
        Alert.alert("Success", "Leave applied successfully");

        // go to home (refresh count)
     router.replace("/tabs/Leave");
      } else {
        Alert.alert(
          "Error",
          res?.data?.error || res?.data?.message || "Failed to apply leave"
        );
      }
    } catch (error) {
      console.log("API ERROR:", error);

      Alert.alert(
        "Error",
        error?.response?.data?.error ||
          error.message ||
          "Network / Server Error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <SafeAreaView style={styles.container}>
          
          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => router.back()}>
              <Ionicons name="arrow-back" size={22} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Apply Leave</Text>
            <View style={{ width: 22 }} />
          </View>

          <ScrollView keyboardShouldPersistTaps="handled">
            
            {/* IMAGE */}
            <Image
              source={require("../assets/images/documents.png")}
              style={styles.topImage}
              resizeMode="cover"
            />

            <View style={styles.card}>
              
              {/* LEAVE TYPE */}
              <Text style={styles.label}>Leave Type</Text>
              <View style={styles.inputBox}>
                <Ionicons name="briefcase" size={16} color="#4CAF50" />
                <Dropdown
                  style={{ flex: 1, marginLeft: 8 }}
                  data={leaveOptions}
                  labelField="label"
                  valueField="value"
                  placeholder="Select Leave Type"
                  value={leaveType}
                  onChange={(item) => setLeaveType(item.value)}
                />
              </View>

              {/* DATE ROW */}
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>From Date</Text>
                  <TouchableOpacity
                    style={styles.inputBox}
                    onPress={() => setShowFrom(true)}
                  >
                    <Ionicons name="calendar" size={18} color="#4A90E2" />
                    <Text style={styles.inputText}>
                      {formatDate(fromDate)}
                    </Text>
                  </TouchableOpacity>
                </View>

                <View style={{ width: 10 }} />

                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>To Date</Text>
                  <TouchableOpacity
                    style={styles.inputBox}
                    onPress={() => setShowTo(true)}
                  >
                    <Ionicons name="calendar" size={18} color="#4A90E2" />
                    <Text style={styles.inputText}>
                      {formatDate(toDate)}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* REASON */}
              <Text style={styles.label}>Reason</Text>
              <View style={styles.inputBox}>
                <Ionicons name="document-text" size={18} color="#F5A623" />
                <TextInput
                  placeholder="Enter reason for leave"
                  value={reason}
                  onChangeText={setReason}
                  style={{ flex: 1, marginLeft: 8 }}
                />
              </View>

              {/* BUTTONS */}
              <View style={styles.buttonRow}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => router.back()}
                >
                  <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.submitBtn}
                  onPress={handleSubmit}
                  disabled={loading}
                >
                  <Text style={styles.submitText}>
                    {loading ? "Submitting..." : "Submit"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* DATE PICKERS */}
            {showFrom && (
              <DateTimePicker
                value={fromDate}
                mode="date"
                onChange={(e, d) => {
                  setShowFrom(false);
                  if (d) setFromDate(d);
                }}
              />
            )}

            {showTo && (
              <DateTimePicker
                value={toDate}
                mode="date"
                onChange={(e, d) => {
                  setShowTo(false);
                  if (d) setToDate(d);
                }}
              />
            )}
          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F2F5FA" },

  header: {
    backgroundColor: "#4A90E2",
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "600" },

  topImage: { width: "100%", height: 160, marginTop: 10 },

  card: {
    backgroundColor: "#fff",
    margin: 15,
    borderRadius: 15,
    padding: 15,
    elevation: 3,
  },

  label: { color: "#666", marginTop: 10, marginBottom: 5 },

  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7F9FC",
    padding: 12,
    borderRadius: 10,
  },

  inputText: { marginLeft: 8, flex: 1 },

  row: { flexDirection: "row" },

  buttonRow: { flexDirection: "row", marginTop: 20 },

  cancelBtn: {
    flex: 1,
    backgroundColor: "#EAEAEA",
    padding: 14,
    borderRadius: 25,
    alignItems: "center",
    marginRight: 10,
  },

  submitBtn: {
    flex: 1,
    backgroundColor: "#4A90E2",
    padding: 14,
    borderRadius: 25,
    alignItems: "center",
  },

  cancelText: { color: "#333", fontWeight: "500" },
  submitText: { color: "#fff", fontWeight: "600" },
});