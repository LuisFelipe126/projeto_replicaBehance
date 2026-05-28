import { ScrollView, View, Text, Image } from "react-native";
import stylesPan from "./css/style-panaderia";
import { Link } from "expo-router";
import styles from "./css/style";
import PanCard from "./components/PanCard";

export default function Home(){
    return(
        <ScrollView contentContainerStyle={stylesPan.containerHome}>
            <View style={stylesPan.nav1}>
                <Image style={{width: 40, height: 40}} source={require("../assets/menu-nav1.png")}/>
                <Image style={{width: 160, height: 52}} source={require("../assets/logo-nav1.png")}/>
                <Image style={{width: 40, height: 40}} source={require("../assets/cart-nav1.png")}/>
            </View>

            <View style={stylesPan.local}>
                <Image style={{width: 30, height: 30}} source={require("../assets/local-ping.png")}/>
                <Text style={{fontSize: 17, fontWeight: 700, color: "#79747E"}}>Localização</Text>
            </View>

            <View style={stylesPan.texts}>
                <Text style={{fontSize: 18, fontWeight: 500, color: "#79747E"}}>Olá Luis!</Text>
                <Text style={{fontSize: 30, fontWeight: 900, color: "#79747E"}}>Feito com carinho</Text>
            </View>

            <View style={stylesPan.buscar}>
                <Image style={{width: 25, height: 25}} source={require("../assets/search.png")}/>
                <Text style={{fontSize: 19, color: "#79747E", fontWeight: 600}}>O que está procurando?</Text>
            </View>

            <PanCard title={"Pão de Banana"} description={"Pão de massa madre e banana com pedaços de chocolate"} price={"R$35,00"} image={require("../assets/pan-banano.png")} href={"/home-panaderia"}/>

            <PanCard title={"Pão Integral"} description={"Pão de massa madre 100% farinha integral com pedaços de amêndoas e nozes"} price={"R$40,00"} image={require("../assets/pan-integral.png")} href={"/home-panaderia"}></PanCard>

            <PanCard title={"Pão de Frutas Secas"} description={"Pão de massa madre e banana com pedaços de chocolate"} price={"R$45,00"} image={require("../assets/pan-frutos.png")} href={"/home-panaderia"}/>

            <PanCard title={"Focazzia"} description={"Pão clássico italiano de alta hidratação e longa fermentação"} price={"R$30,00"} image={require("../assets/pan-focazzia.png")} href={"/home-panaderia"}></PanCard>

        </ScrollView>
    );
}