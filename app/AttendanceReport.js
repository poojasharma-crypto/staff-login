import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";

export default function AttendanceReport() {
  // ✅ useNavigation hook — works even if navigation prop is not passed
  const navigation = useNavigation();

  const handleBack = () => {
    if (navigation && navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>

      {/* ── HEADER ── */}
      <LinearGradient colors={["#6EA8FE", "#3B82F6"]} style={styles.header}>
        <TouchableOpacity
          onPress={handleBack}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={styles.backBtn}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Attendance Report</Text>
        <View style={{ width: 22 }} />
      </LinearGradient>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >

        {/* ── DATE FILTER ── */}
        <View style={styles.dateBox}>
          <View style={styles.dateRow}>
            <Ionicons name="calendar-outline" size={17} color="#888" />
            <Text style={styles.dateText}>  22 Apr – 23 Apr 2024</Text>
          </View>
          <View style={styles.filterRow}>
            <TouchableOpacity style={styles.todayBtn}>
              <Text style={styles.todayText}>Today</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.weekBtn}>
              <Text style={styles.weekText}>This Week</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ── ATTENDANCE OVERVIEW ── */}
        <Text style={styles.sectionTitle}>Attendance Overview</Text>
        <View style={styles.overviewCard}>
          <OverviewItem icon="check-circle"    color="#22c55e" num="45" label="Present"  percent="87%" />
          <OverviewItem icon="cancel"           color="#ef4444" num="04" label="Absent"   percent="8%"  />
          <OverviewItem icon="schedule"         color="#f59e0b" num="03" label="Late"     percent="6%"  />
          <OverviewItem icon="nightlight-round" color="#3b82f6" num="02" label="Half Day" percent="4%"  />
        </View>

        {/* ── DAILY REPORT ── */}
        <Text style={styles.sectionTitle}>Daily Report</Text>
        <View style={styles.card}>

          {/* Date heading with lines */}
          <View style={styles.dateHeadRow}>
            <View style={styles.headLine} />
            <Text style={styles.dateHeading}>Tue, 23 Apr 2024</Text>
            <View style={styles.headLine} />
          </View>

          {/* TABLE HEADER */}
          <View style={styles.tableHeader}>
            <Text style={[styles.th, styles.c1]}>Employee</Text>
            <Text style={[styles.th, styles.c2]}>Check-In</Text>
            <Text style={[styles.th, styles.c3]}>Check-Out</Text>
            <Text style={[styles.th, styles.c4]}>Status</Text>
          </View>

          {/* ROWS */}
          <EmpRow
            avatarUri="https://api.dicebear.com/7.x/avataaars/png?seed=Rahul&backgroundColor=b6e3f4&top=shortHairShortWaved&accessories=none&clothesColor=3b82f6"
            name="Rahul Verma"
            sub="Software Engineer · IT"
            checkIn="09:15 AM"
            checkOut="08:57 PM"
            status="Present"
          />
          <EmpRow
            avatarUri="https://api.dicebear.com/7.x/avataaars/png?seed=Aman&backgroundColor=b6e3f4&top=shortHairShortFlat&accessories=none&clothesColor=1e40af"
            name="Aman Gupta"
            sub="Developer · IT"
            checkIn="08:50 AM"
            checkOut="09:10 PM"
            status="Present"
          />
          <EmpRow
            avatarUri="https://api.dicebear.com/7.x/avataaars/png?seed=Swati&backgroundColor=bfdbfe&top=longHairStraight&accessories=none&clothesColor=374151"
            name="Swati Deshpande"
            sub="HR Manager · HR"
            checkIn="10:25 AM"
            checkOut="07:53 PM"
            status="Late"
            last
          />
        </View>

      </ScrollView>
    </View>
  );
}

/* ─── OVERVIEW ITEM ─── */
function OverviewItem({ icon, color, num, label, percent }) {
  return (
    <View style={styles.overItem}>
      <MaterialIcons name={icon} size={28} color={color} />
      <Text style={[styles.overNum, { color }]}>{num}</Text>
      <Text style={styles.overLabel}>{label}</Text>
      <Text style={styles.overPct}>{percent}</Text>
    </View>
  );
}

/* ─── EMPLOYEE ROW ─── */
function EmpRow({ avatarUri, name, sub, checkIn, checkOut, status, last }) {
  const present = status === "Present";
  const late    = status === "Late";

  const badgeBg   = present ? "#dcfce7" : late ? "#fef3c7" : "#fee2e2";
  const badgeClr  = present ? "#16a34a" : late ? "#b45309" : "#991b1b";
  const badgeIcon = present ? "check"   : late ? "schedule" : "close";

  return (
    <View style={[styles.row, last && { borderBottomWidth: 0 }]}>

      {/* COL 1 — avatar + name */}
      <View style={styles.c1}>
        <Image
          source={{ uri: avatarUri }}
          style={styles.avatar}
        />
        <View style={styles.nameWrap}>
          <Text style={styles.empName} numberOfLines={1}>{name}</Text>
          <Text style={styles.empSub}  numberOfLines={1}>{sub}</Text>
        </View>
      </View>

      {/* COL 2 — Check-In */}
      <Text style={[styles.timeText, styles.c2]}>{checkIn}</Text>

      {/* COL 3 — Check-Out */}
      <Text style={[styles.timeText, styles.c3]}>{checkOut}</Text>

      {/* COL 4 — Status badge */}
      <View style={styles.c4}>
        <View style={[styles.badge, { backgroundColor: badgeBg }]}>
          <MaterialIcons name={badgeIcon} size={11} color={badgeClr} />
          <Text style={[styles.badgeTxt, { color: badgeClr }]}>{status}</Text>
        </View>
      </View>

    </View>
  );
}

/* ─── STYLES ─── */
const styles = StyleSheet.create({

  container: { flex: 1, backgroundColor: "#eef2f7" },

  /* HEADER */
  header: {
    paddingTop: 50,
    paddingBottom: 14,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  backBtn: { padding: 4 },

  /* DATE BOX */
  dateBox: {
    backgroundColor: "#fff",
    margin: 14,
    padding: 16,
    borderRadius: 16,
    elevation: 3,
    shadowColor: "#000", shadowOpacity: 0.07,
    shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
  },
  dateRow: { flexDirection: "row", alignItems: "center", marginBottom: 12 },
  dateText: { fontSize: 15, color: "#222", fontWeight: "600" },
  filterRow: { flexDirection: "row", gap: 10 },
  todayBtn: {
    borderWidth: 1.5, borderColor: "#22c55e",
    backgroundColor: "#f0fdf4",
    paddingHorizontal: 20, paddingVertical: 8, borderRadius: 10,
  },
  todayText: { color: "#16a34a", fontWeight: "700", fontSize: 14 },
  weekBtn: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 20, paddingVertical: 8, borderRadius: 10,
  },
  weekText: { color: "#fff", fontWeight: "700", fontSize: 14 },

  /* SECTION TITLE */
  sectionTitle: {
    marginHorizontal: 14, marginTop: 2, marginBottom: 8,
    fontWeight: "800", fontSize: 17, color: "#0f172a",
  },

  /* OVERVIEW CARD */
  overviewCard: {
    backgroundColor: "#fff",
    marginHorizontal: 14, marginBottom: 14,
    paddingVertical: 18, paddingHorizontal: 10,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000", shadowOpacity: 0.07,
    shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
  },
  overItem: { flex: 1, alignItems: "center", gap: 3 },
  overNum:  { fontSize: 22, fontWeight: "800" },
  overLabel:{ fontSize: 12, color: "#555", fontWeight: "600" },
  overPct:  { fontSize: 11, color: "#888" },

  /* DAILY REPORT CARD */
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 14, marginBottom: 20,
    borderRadius: 16,
    paddingHorizontal: 12, paddingTop: 14, paddingBottom: 8,
    elevation: 3,
    shadowColor: "#000", shadowOpacity: 0.07,
    shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
  },

  /* Date heading */
  dateHeadRow: {
    flexDirection: "row", alignItems: "center",
    marginBottom: 14, gap: 8,
  },
  headLine:    { flex: 1, height: 1, backgroundColor: "#e2e8f0" },
  dateHeading: { fontWeight: "700", fontSize: 15, color: "#0f172a" },

  /* COLUMN WIDTHS — same for header + rows */
  c1: { flex: 2.4, flexDirection: "row", alignItems: "center", gap: 8 },
  c2: { flex: 1 },
  c3: { flex: 1 },
  c4: { flex: 1, alignItems: "flex-start" },

  /* TABLE HEADER */
  tableHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: 8,
    marginBottom: 6,
  },
  th: { fontSize: 11, color: "#94a3b8", fontWeight: "700" },

  /* ROW */
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
  },

  /* Avatar */
  avatar: {
    width: 42, height: 42, borderRadius: 21,
    backgroundColor: "#bfdbfe",
  },
  nameWrap: { flex: 1 },
  empName: { fontSize: 12, fontWeight: "700", color: "#0f172a" },
  empSub:  { fontSize: 10, color: "#64748b", marginTop: 2 },

  /* Times */
  timeText: { fontSize: 12, fontWeight: "600", color: "#1e293b" },

  /* Badge */
  badge: {
    flexDirection: "row", alignItems: "center", gap: 3,
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 20,
  },
  badgeTxt: { fontSize: 11, fontWeight: "700" },
});