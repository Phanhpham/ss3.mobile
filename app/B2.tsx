import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import Box from "@/components/Box";

export default function B2() {
  const boxes = [
    { name: "box1", color: "#EF4444", width: 100, height: 40 },
    { name: "box2", color: "#F97316", width: 80, height: 50 },
    { name: "box3", color: "#22C55E", width: 120, height: 60 },
    { name: "box4", color: "#3B82F6", width: 90, height: 30 },
    { name: "box5", color: "#8B5CF6", width: 110, height: 55 },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Lần 1: Sắp xếp dọc (column) */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Lần 1: Sắp xếp dọc (column)</Text>
        <View style={styles.columnContainer}>
          {boxes.map((box, index) => (
            <Box
              key={index}
              color={box.color}
              width={box.width}
              height={box.height}
              name={box.name}
            />
          ))}
        </View>
      </View>

      {/* Lần 2: Sắp xếp ngang (row) */}
      <View style={[styles.section, styles.darkSection]}>
        <Text style={[styles.sectionTitle, styles.darkText]}>
          Lần 2: Sắp xếp ngang (row)
        </Text>
        <View style={styles.rowContainer}>
          {boxes.map((box, index) => (
            <Box
              key={index}
              color={box.color}
              width={box.width}
              height={box.height}
              name={box.name}
            />
          ))}
        </View>
      </View>

      {/* Lần 3: Sắp xếp dạng lưới (wrap) */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Lần 3: Sắp xếp dạng lưới (wrap)</Text>
        <View style={styles.wrapContainer}>
          {boxes.map((box, index) => (
            <Box
              key={index}
              color={box.color}
              width={box.width}
              height={box.height}
              name={box.name}
            />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  section: {
    padding: 20,
    marginBottom: 20,
  },
  darkSection: {
    backgroundColor: "#e0e0e0",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    textAlign: "center",
  },
  darkText: {
    color: "#333",
  },
  columnContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    flexWrap: "nowrap",
  },
  wrapContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-around",
    alignItems: "center",
  },
});
