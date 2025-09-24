import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  ScrollView,
  TouchableOpacity,
} from "react-native";

const { width: screenWidth } = Dimensions.get("window");

// Sample product data
const sampleProducts = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    price: "29.990.000đ",
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=300&h=300&fit=crop",
    category: "Điện thoại",
  },
  {
    id: 2,
    name: "MacBook Air M2",
    price: "25.990.000đ",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop",
    category: "Laptop",
  },
  {
    id: 3,
    name: "AirPods Pro",
    price: "5.990.000đ",
    image:
      "https://images.unsplash.com/photo-1606220838315-056192d5e927?w=300&h=300&fit=crop",
    category: "Phụ kiện",
  },
  {
    id: 4,
    name: "iPad Pro 12.9",
    price: "22.990.000đ",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop",
    category: "Máy tính bảng",
  },
  {
    id: 5,
    name: "Apple Watch Series 9",
    price: "8.990.000đ",
    image:
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop",
    category: "Đồng hồ",
  },
  {
    id: 6,
    name: "Samsung Galaxy S24",
    price: "24.990.000đ",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop",
    category: "Điện thoại",
  },
  {
    id: 7,
    name: "Dell XPS 13",
    price: "28.990.000đ",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop",
    category: "Laptop",
  },
  {
    id: 8,
    name: "Sony WH-1000XM5",
    price: "7.990.000đ",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop",
    category: "Tai nghe",
  },
];

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    price: string;
    image: string;
    category: string;
  };
  cardWidth: number;
  cardHeight: number;
  fontSize: number;
}

function ProductCard({
  product,
  cardWidth,
  cardHeight,
  fontSize,
}: ProductCardProps) {
  return (
    <TouchableOpacity
      style={[styles.productCard, { width: cardWidth, height: cardHeight }]}
    >
      <Image source={{ uri: product.image }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <Text
          style={[styles.productName, { fontSize: fontSize }]}
          numberOfLines={2}
        >
          {product.name}
        </Text>
        <Text style={[styles.productPrice, { fontSize: fontSize * 0.9 }]}>
          {product.price}
        </Text>
        <Text style={[styles.productCategory, { fontSize: fontSize * 0.8 }]}>
          {product.category}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default function ProductGrid() {
  const [numColumns, setNumColumns] = useState(2);
  const [cardWidth, setCardWidth] = useState(0);
  const [cardHeight, setCardHeight] = useState(0);
  const [fontSize, setFontSize] = useState(14);

  useEffect(() => {
    const updateLayout = () => {
      const { width } = Dimensions.get("window");

      // Determine number of columns based on screen width
      let columns = 2; // Default for phone portrait
      if (width >= 1024) {
        // Tablet
        columns = 4;
      } else if (width >= 768) {
        // Phone landscape or small tablet
        columns = 3;
      } else {
        // Phone portrait
        columns = 2;
      }

      setNumColumns(columns);

      // Calculate card dimensions
      const padding = 16; // Total horizontal padding
      const gap = 12; // Gap between cards
      const availableWidth = width - padding;
      const totalGapWidth = (columns - 1) * gap;
      const cardWidth = (availableWidth - totalGapWidth) / columns;
      const cardHeight = cardWidth * 1.4; // Aspect ratio 1:1.4

      setCardWidth(cardWidth);
      setCardHeight(cardHeight);

      // Calculate font size based on card width
      const baseFontSize = Math.max(12, cardWidth * 0.08);
      setFontSize(baseFontSize);
    };

    updateLayout();

    const subscription = Dimensions.addEventListener("change", updateLayout);
    return () => subscription?.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách sản phẩm</Text>
      <Text style={styles.subtitle}>
        {numColumns} sản phẩm trên một hàng • Màn hình:{" "}
        {Math.round(screenWidth)}px
      </Text>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {sampleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cardWidth={cardWidth}
              cardHeight={cardHeight}
              fontSize={fontSize}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
    color: "#333",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingBottom: 20,
  },
  productCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "hidden",
  },
  productImage: {
    width: "100%",
    height: "60%",
    resizeMode: "cover",
  },
  productInfo: {
    padding: 12,
    flex: 1,
    justifyContent: "space-between",
  },
  productName: {
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  productPrice: {
    fontWeight: "bold",
    color: "#e74c3c",
    marginBottom: 4,
  },
  productCategory: {
    color: "#666",
    fontStyle: "italic",
  },
});
