import { View, TextInput } from "react-native";
import stylesPan from "../css/style-panaderia";

type propsFormField = {
    placeholder: string;
    secure: boolean;
}

export default function FormField(props: propsFormField) {
    return (
        <View>
            <TextInput placeholder={props.placeholder} placeholderTextColor={"#79747E"} style={stylesPan.input} secureTextEntry={props.secure} />
        </View>
    );
}

