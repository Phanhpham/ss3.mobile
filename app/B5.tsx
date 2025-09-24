import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Platform,
  StatusBar,
  SafeAreaView,
} from "react-native";

interface HeaderProps {
  title?: string;
}

export default function Header({ title = "Trang chủ" }: HeaderProps) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle={Platform.OS === "ios" ? "dark-content" : "light-content"}
        backgroundColor={Platform.OS === "android" ? "#2196F3" : "transparent"}
      />
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: Platform.select({
      ios: "#fff",
      android: "#2196F3",
    }),
  },
  header: {
    height: 56,
    justifyContent: "center",
    alignItems: Platform.select({
      ios: "center",
      android: "flex-start",
    }),
    paddingHorizontal: Platform.select({
      ios: 16,
      android: 16,
    }),
    backgroundColor: Platform.select({
      ios: "#fff",
      android: "#2196F3",
    }),
    // iOS: Bottom border/shadow
    ...Platform.select({
      ios: {
        borderBottomWidth: 0.5,
        borderBottomColor: "#E0E0E0",
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      // Android: Elevation for Material Design
      android: {
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
      },
    }),
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: Platform.select({
      ios: "#000",
      android: "#fff",
    }),
    textAlign: Platform.select({
      ios: "center",
      android: "left",
    }),
  },
});

// Demo screen to showcase the Header
export function HeaderDemo() {
  return (
    <View style={demoStyles.demoContainer}>
      <Header title="Trang chủ" />
      <View style={demoStyles.content}>
        <Text style={demoStyles.contentText}>
          Nội dung của ứng dụng ở đây...
        </Text>
        <Text style={demoStyles.contentText}>
          Header ở trên sẽ tự động thay đổi theo nền tảng.
        </Text>
      </View>
    </View>
  );
}

const demoStyles = StyleSheet.create({
  demoContainer: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  contentText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
    marginBottom: 8,
  },
});
