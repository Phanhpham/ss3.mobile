import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import ProfileCard from "@/components/ProfileCard";

export default function B1() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <ProfileCard />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
  },
});
