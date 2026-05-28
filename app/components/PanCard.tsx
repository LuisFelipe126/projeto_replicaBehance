import { Text, Pressable, Image, View, ImageSourcePropType } from "react-native";
import stylesPan from "../css/style-panaderia";
import { Link, Href } from "expo-router";

type PropsPanCard = {
    title: string;
    description: string;
    price: string; 
    image: ImageSourcePropType;
    href: Href;
}

export default function PanCard({ title, description, price, image, href }: PropsPanCard) {
    return (
        <Link href={href} asChild>
            <Pressable style={stylesPan.card}>
                <Image source={image} style={stylesPan.cardImage} />

                <View style={{display: "flex", alignItems: "flex-end"}}>
                    
                    <View style={{width: 190}}>
                        <Text style={stylesPan.cardTitle}>{title}</Text>
                    </View>

                    <View style={{width: 190}}>
                        <Text style={stylesPan.cardDescription}>{description}</Text>
                    </View>

                    <View style={stylesPan.cardPrice}>
                        <Text style={{color: "#315bc8", fontSize: 23, fontWeight: 800, fontStyle: "italic"}}>{price}</Text>
                        <Image style={{width: 25, height: 25}} source={require("../../assets/likes.png")}/>
                    </View>
                </View>
            </Pressable>
        </Link>
    );

}