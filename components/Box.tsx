import React from "react";
import { View, StyleSheet } from "react-native";

interface BoxProps {
  color: string;
  width: number;
  height: number;
  name: string;
}

export default function Box({ color, width, height, name }: BoxProps) {
  return (
    <View
      style={[
        styles.box,
        {
          backgroundColor: color,
          width: width,
          height: height,
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: 8,
    marginVertical: 4,
  },
});



