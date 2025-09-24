import { ScrollView } from "react-native";
import { Text } from "react-native";
import B1 from "./B1";
import B2 from "./B2";
import B3 from "./B3";
import B4 from "./B4";
import B5 from "./B5";
import B6 from "./B6";
import B8 from "./B8";
export default function RootLayout() {
  return (
    <>
     <ScrollView>
      <Text>Bài 1</Text>
      <B1 />
      <Text>Bài 2</Text>
      <B2 />
      <Text>Bài 3</Text>
      <B3 />
      <Text>Bài 4</Text>
      <B4 />
      <Text>Bài 5+6 </Text>
      <B5/>
      <B6/>
      <B8/>
      </ScrollView>
    </>
   
  );
}