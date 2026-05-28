import { View, Image } from "react-native";
import stylesPan from "../css/style-panaderia";

export default function HeaderImage() {
  return (
    <View>
      <Image
        style={stylesPan.imgLogin}
        source={require("../../assets/logo-login.png")}
      />
    </View>
  );
}