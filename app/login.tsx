import { ImageBackground, View, Text } from "react-native";
import stylesPan from "./css/style-panaderia";
import HeaderImage from "./components/HeaderImage";
import FormField from "./components/FormField";
import { Link } from "expo-router";

export default function Login(){
    return(
        <ImageBackground source={require("../assets/pan.png")} style={stylesPan.background} imageStyle={stylesPan.imageBackground}>
            <View style={stylesPan.container}>
                <HeaderImage/>

                <FormField placeholder={"Usuario"} secure={false}/>
                <FormField placeholder={"Senha"} secure={true}/>

                <Link style={stylesPan.login} href={"/home-panaderia"}>
                    <Text>Iniciar sessão</Text>
                </Link>

                <Text style={{color: "#315BC8", fontSize: 20, fontWeight: 700, marginTop: 20, marginBottom: 20}}>Esqueceu a senha?</Text>

                <Link style={stylesPan.criar} href={"/cadastro"}>
                    <Text>Criar conta</Text>
                </Link>

                <Text style={{color: "#315BC8", fontSize: 20, fontWeight: 700, marginTop: 80}}>Precisa de ajuda?</Text>
            </View>
        </ImageBackground>
    );
}
