import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Heart, MessageCircle, Send } from "lucide-react-native";

export default function SocialMediaPost() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.postCard}>
        {/* Header */}
        <View style={styles.header}>
          <Image
            source={{
              uri: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
            }}
            style={styles.avatar}
          />
          <Text style={styles.username}>thuy_anh26</Text>
        </View>

        {/* Content - Post Image */}
        <View style={styles.content}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
            }}
            style={styles.postImage}
            resizeMode="cover"
          />
        </View>

        {/* Action Bar */}
        <View style={styles.actionBar}>
          <TouchableOpacity style={styles.actionButton}>
            <Heart size={24} color="red" strokeWidth={1.5} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <MessageCircle size={24} color="#000" strokeWidth={1.5} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Send size={24} color="#000" strokeWidth={1.5} />
          </TouchableOpacity>
        </View>

        {/* Description */}
        <View style={styles.description}>
          <Text style={styles.descriptionText}>
            <Text style={styles.boldUsername}>thuy_anh26</Text> Một buổi chiều
            yên bình bên bờ biển. 🌊 ☀️
          </Text>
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
  postCard: {
    backgroundColor: "#fff",
    margin: 16,
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },
  username: {
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 12,
    color: "#000",
  },
  content: {
    marginBottom: 12,
  },
  postImage: {
    width: "100%",
    height: 300,
    borderRadius: 8,
  },
  actionBar: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginBottom: 12,
    paddingHorizontal: 4
  },
  actionButton: {
    padding: 8,
  },
  description: {
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#000",
  },
  boldUsername: {
    fontWeight: "bold",
  },
});
