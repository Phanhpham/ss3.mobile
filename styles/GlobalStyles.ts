import { StyleSheet, Platform } from "react-native";

// Color palette for the entire application
export const COLORS = {
  // Primary colors
  primary: "#007AFF",
  primaryDark: "#0056CC",
  primaryLight: "#4DA6FF",
  
  // Secondary colors
  secondary: "#6C757D",
  secondaryDark: "#495057",
  secondaryLight: "#ADB5BD",
  
  // Text colors
  text: {
    primary: "#212529",
    secondary: "#6C757D",
    light: "#ADB5BD",
    white: "#FFFFFF",
    error: "#DC3545",
    success: "#28A745",
    warning: "#FFC107",
  },
  
  // Background colors
  background: {
    primary: "#FFFFFF",
    secondary: "#F8F9FA",
    tertiary: "#E9ECEF",
    dark: "#212529",
  },
  
  // Status colors
  error: "#DC3545",
  success: "#28A745",
  warning: "#FFC107",
  info: "#17A2B8",
  
  // Border colors
  border: {
    light: "#E9ECEF",
    medium: "#DEE2E6",
    dark: "#ADB5BD",
  },
  
  // Shadow colors
  shadow: {
    light: "rgba(0, 0, 0, 0.1)",
    medium: "rgba(0, 0, 0, 0.15)",
    dark: "rgba(0, 0, 0, 0.25)",
  },
};

// Font sizes for consistent typography
export const FONT_SIZES = {
  // Text sizes
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 28,
  
  // Specific use cases
  caption: 12,
  body: 16,
  subtitle: 18,
  title: 24,
  heading: 28,
  display: 32,
  
  // Platform specific
  button: Platform.OS === "ios" ? 16 : 14,
  input: Platform.OS === "ios" ? 16 : 14,
};

// Font weights
export const FONT_WEIGHTS = {
  light: "300" as const,
  normal: "400" as const,
  medium: "500" as const,
  semiBold: "600" as const,
  bold: "700" as const,
  extraBold: "800" as const,
};

// Spacing system for consistent margins and padding
export const SPACING = {
  // Small spacing
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  
  // Specific use cases
  padding: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  
  margin: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  
  // Layout spacing
  section: 24,
  container: 16,
  card: 12,
  element: 8,
};

// Border radius values
export const BORDER_RADIUS = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 20,
  round: 50,
};

// Common container styles
export const CONTAINER_STYLES = StyleSheet.create({
  // Main container
  container: {
    flex: 1,
    backgroundColor: COLORS.background.secondary,
  },
  
  // Content container
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
  },
  
  // Centered container
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
  },
  
  // Card container
  card: {
    backgroundColor: COLORS.background.primary,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    shadowColor: COLORS.shadow.light,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  // Section container
  section: {
    marginBottom: SPACING.section,
  },
  
  // Row container
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  
  // Column container
  column: {
    flexDirection: "column",
  },
  
  // Space between
  spaceBetween: {
    justifyContent: "space-between",
  },
  
  // Space around
  spaceAround: {
    justifyContent: "space-around",
  },
  
  // Center
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
});

// Common text styles
export const TEXT_STYLES = StyleSheet.create({
  // Headings
  h1: {
    fontSize: FONT_SIZES.display,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.lg,
  },
  
  h2: {
    fontSize: FONT_SIZES.heading,
    fontWeight: FONT_WEIGHTS.bold,
    color: COLORS.text.primary,
    marginBottom: SPACING.md,
  },
  
  h3: {
    fontSize: FONT_SIZES.title,
    fontWeight: FONT_WEIGHTS.semiBold,
    color: COLORS.text.primary,
    marginBottom: SPACING.sm,
  },
  
  // Body text
  body: {
    fontSize: FONT_SIZES.body,
    fontWeight: FONT_WEIGHTS.normal,
    color: COLORS.text.primary,
    lineHeight: 24,
  },
  
  bodySecondary: {
    fontSize: FONT_SIZES.body,
    fontWeight: FONT_WEIGHTS.normal,
    color: COLORS.text.secondary,
    lineHeight: 24,
  },
  
  // Caption
  caption: {
    fontSize: FONT_SIZES.caption,
    fontWeight: FONT_WEIGHTS.normal,
    color: COLORS.text.secondary,
  },
  
  // Button text
  buttonText: {
    fontSize: FONT_SIZES.button,
    fontWeight: FONT_WEIGHTS.semiBold,
    textAlign: "center",
  },
  
  // Input text
  inputText: {
    fontSize: FONT_SIZES.input,
    fontWeight: FONT_WEIGHTS.normal,
    color: COLORS.text.primary,
  },
  
  // Error text
  error: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.normal,
    color: COLORS.text.error,
    marginTop: SPACING.xs,
  },
});

// Common button styles
export const BUTTON_STYLES = StyleSheet.create({
  // Primary button
  primary: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  
  primaryText: {
    color: COLORS.text.white,
    fontSize: FONT_SIZES.button,
    fontWeight: FONT_WEIGHTS.semiBold,
  },
  
  // Secondary button
  secondary: {
    backgroundColor: COLORS.background.primary,
    borderWidth: 1,
    borderColor: COLORS.border.medium,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  
  secondaryText: {
    color: COLORS.text.primary,
    fontSize: FONT_SIZES.button,
    fontWeight: FONT_WEIGHTS.semiBold,
  },
  
  // Disabled button
  disabled: {
    backgroundColor: COLORS.secondaryLight,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  
  disabledText: {
    color: COLORS.text.light,
    fontSize: FONT_SIZES.button,
    fontWeight: FONT_WEIGHTS.semiBold,
  },
});

// Common input styles
export const INPUT_STYLES = StyleSheet.create({
  // Default input
  default: {
    backgroundColor: COLORS.background.primary,
    borderWidth: 1,
    borderColor: COLORS.border.medium,
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    fontSize: FONT_SIZES.input,
    color: COLORS.text.primary,
  },
  
  // Focused input
  focused: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  
  // Error input
  error: {
    borderColor: COLORS.error,
    borderWidth: 1,
  },
  
  // Disabled input
  disabled: {
    backgroundColor: COLORS.background.tertiary,
    borderColor: COLORS.border.light,
    color: COLORS.text.light,
  },
});

// Shadow styles
export const SHADOW_STYLES = StyleSheet.create({
  // Light shadow
  light: {
    shadowColor: COLORS.shadow.light,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  
  // Medium shadow
  medium: {
    shadowColor: COLORS.shadow.medium,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  
  // Large shadow
  large: {
    shadowColor: COLORS.shadow.dark,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
});

