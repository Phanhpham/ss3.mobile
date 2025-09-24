import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  ScrollView,
  StatusBar,
} from "react-native";
import {
  COLORS,
  FONT_SIZES,
  SPACING,
  BORDER_RADIUS,
  CONTAINER_STYLES,
  TEXT_STYLES,
} from "../styles/GlobalStyles";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

export default function NewsArticle() {
  const [titleFontSize, setTitleFontSize] = useState(24);
  const [contentFontSize, setContentFontSize] = useState(16);

  useEffect(() => {
    const updateFontSizes = () => {
      const { width } = Dimensions.get("window");

      // Responsive title font size
      const baseTitleSize = Math.max(20, width * 0.06);
      setTitleFontSize(baseTitleSize);

      // Responsive content font size
      const baseContentSize = Math.max(14, width * 0.04);
      setContentFontSize(baseContentSize);
    };

    updateFontSizes();

    const subscription = Dimensions.addEventListener("change", updateFontSizes);
    return () => subscription?.remove();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="transparent"
        translucent
      />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Banner Image */}
        <View style={styles.bannerContainer}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=250&fit=crop",
            }}
            style={styles.bannerImage}
            resizeMode="cover"
          />
        </View>

        {/* Article Content */}
        <View style={styles.contentContainer}>
          {/* Title */}
          <Text style={[styles.title, { fontSize: titleFontSize }]}>
            React Native: Xây dựng ứng dụng di động đa nền tảng
          </Text>

          {/* Author Information */}
          <View style={styles.authorSection}>
            <Image
              source={{
                uri: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
              }}
              style={styles.avatar}
            />
            <View style={styles.authorInfo}>
              <Text style={styles.authorName}>Sơn Nguyễn</Text>
              <Text style={styles.publishDate}>Đăng ngày: 07/09/2025</Text>
            </View>
          </View>

          {/* Article Content */}
          <View style={styles.articleContent}>
            <Text style={[styles.paragraph, { fontSize: contentFontSize }]}>
              React Native đã cách mạng hóa lĩnh vực phát triển ứng dụng di động
              bằng cách cho phép các nhà phát triển xây dựng các ứng dụng gốc
              cho cả iOS và Android từ một cơ sở mã duy nhất. Được phát triển
              bởi Facebook, framework này sử dụng thư viện React, một trong
              những thư viện JavaScript phổ biến nhất để xây dựng giao diện
              người dùng.
            </Text>

            <Text style={[styles.paragraph, { fontSize: contentFontSize }]}>
              Ưu điểm lớn nhất của React Native là hiệu suất cao và trải nghiệm
              người dùng mượt mà. Không giống như các framework hybrid khác,
              React Native sử dụng các component gốc thực sự, đảm bảo hiệu suất
              tương đương với ứng dụng được phát triển bằng ngôn ngữ gốc.
            </Text>

            <Text style={[styles.paragraph, { fontSize: contentFontSize }]}>
              Framework này cũng hỗ trợ hot reloading, cho phép các nhà phát
              triển xem ngay lập tức những thay đổi trong mã mà không cần khởi
              động lại ứng dụng. Điều này làm tăng đáng kể tốc độ phát triển và
              cải thiện trải nghiệm của nhà phát triển.
            </Text>

            <Text style={[styles.paragraph, { fontSize: contentFontSize }]}>
              Với cộng đồng phát triển mạnh mẽ và hệ sinh thái thư viện phong
              phú, React Native đã trở thành lựa chọn hàng đầu cho nhiều công ty
              công nghệ lớn như Facebook, Instagram, Airbnb, và Uber.
            </Text>

            <Text style={[styles.paragraph, { fontSize: contentFontSize }]}>
              Việc học React Native không chỉ giúp bạn phát triển ứng dụng di
              động mà còn mở ra cơ hội nghề nghiệp rộng lớn trong lĩnh vực công
              nghệ di động đang phát triển mạnh mẽ.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  bannerContainer: {
    width: "100%",
    height: screenHeight * 0.3, 
  },
  bannerImage: {
    width: "100%",
    height: "100%",
  },
  contentContainer: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  title: {
    fontFamily: "System",
    fontWeight: "bold",
    color: COLORS.text.primary,
    lineHeight: 32,
    marginBottom: SPACING.lg,
    textAlign: "left",
  },
  authorSection: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: SPACING.xl,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: SPACING.md,
  },
  authorInfo: {
    flex: 1,
  },
  authorName: {
    fontSize: FONT_SIZES.md,
    fontWeight: "600",
    color: COLORS.text.primary,
    marginBottom: SPACING.xs,
  },
  publishDate: {
    fontSize: FONT_SIZES.sm,
    color: COLORS.text.secondary,
  },
  articleContent: {
    marginTop: SPACING.md,
  },
  paragraph: {
    fontFamily: "System", 
    color: COLORS.text.primary,
    lineHeight: 24,
    marginBottom: SPACING.lg,
    textAlign: "justify",
  },
});
