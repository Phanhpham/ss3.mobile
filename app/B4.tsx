import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import {
  COLORS,
  FONT_SIZES,
  SPACING,
  BORDER_RADIUS,
  CONTAINER_STYLES,
  TEXT_STYLES,
  BUTTON_STYLES,
  INPUT_STYLES,
} from "../styles/GlobalStyles";

export default function LoginScreen() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // Handle login logic here
    console.log("Login pressed", { username, password });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require("../assets/images/logo-rikkei2.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Input Fields */}
        <View style={styles.inputContainer}>
          <TextInput
            style={[INPUT_STYLES.default, styles.input]}
            placeholder="Tên đăng nhập"
            placeholderTextColor={COLORS.text.secondary}
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
          />
          <TextInput
            style={[INPUT_STYLES.default, styles.input]}
            placeholder="Mật khẩu"
            placeholderTextColor={COLORS.text.secondary}
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        {/* Login Button */}
        <TouchableOpacity
          style={[BUTTON_STYLES.primary, styles.loginButton]}
          onPress={handleLogin}
        >
          <Text style={BUTTON_STYLES.primaryText}>Đăng nhập</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.secondary,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.xxxl,
  },
  logoContainer: {
    marginBottom: SPACING.xxxl + SPACING.xl, // 48px
    alignItems: "center",
  },
  logo: {
    width: 300,
    height: 110,
  },
  inputContainer: {
    width: "100%",
    marginBottom: SPACING.xxxl,
  },
  input: {
    marginBottom: SPACING.lg,
  },
  loginButton: {
    width: "100%",
  },
});
