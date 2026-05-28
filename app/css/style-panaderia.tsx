import { StyleSheet } from "react-native";

const stylesPan = StyleSheet.create({
    background: {
        width: "100%",
        height: "100%",
    },
    imageBackground: {
        width: "100%",
        height: "100%",
        opacity: 0.5,
        justifyContent: "center",
        alignItems: "center"
    },
    container: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 30
    },
    imgLogin: {
        width: 260,
        height: 110,
        marginBottom: 80
    },
    input: {
        backgroundColor: "#ffffff",
        padding: 15,
        paddingInline: 20,
        borderRadius: 25,
        width: 320,
        boxShadow: "0px 2px 5px 0px #0000008b",
        marginBottom: 20,
        color: "#000000",
        fontWeight: 600
    },
    login: {
        backgroundColor: "#315BC8",
        color: "#dad6dd",
        fontSize: 20,
        fontWeight: 700,
        padding: 20,
        width: 300,
        textAlign: "center",
        borderRadius: 25,
        cursor: "pointer",
        boxShadow: "0px 2px 5px 0px #0000008b",
    },
    criar: {
        backgroundColor: "#F0F2F9",
        borderColor: "#315bc8",
        borderWidth: 4,
        borderRadius: 25,
        color: "#315bc8",
        fontSize: 20,
        fontWeight: 700,
        padding: 20,
        width: 300,
        textAlign: "center",
        cursor: "pointer",
        boxShadow: "0px 2px 5px 0px #0000008b",
    },

    containerHome: {
    width: "100%",
    alignItems: "center",
    paddingBottom: 40,
},
    nav1: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        gap: 30,
        marginTop: 60,
        marginBottom: 15,
    },
    local: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "row",
        gap: 5,
        backgroundColor: "#d9d9d9",
        width: 370,
        borderRadius: 25,
        padding: 10,
    },
    texts: {
        textAlign: "left",
        width: 340,
        marginTop: 10,
        marginBottom: 10,
    },
    buscar: {
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        flexDirection: "row",
        gap: 5,
        width: 370,
        backgroundColor: "#d9d9d9",
        borderRadius: 25,
        padding: 12,
        paddingRight: 70,
        marginBottom: 30,
    },

    card: {
        backgroundColor: "#FFEAD5",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        paddingRight: 15,
        paddingTop: 15,
        paddingBottom: 5,
        borderRadius: 25,
        width: 370,
        boxShadow: "0px 15px 20px 0px #0000002a",
        marginBottom: 30
    },
    cardImage: {
        width: 190,
        height: 190,
        left: -18,
        position: "absolute",
    },
    cardTitle: {
        textAlign: "right",
        color: "#315bc8",
        fontSize: 23,
        fontWeight: 700,
    },
    cardDescription: {
        display: "flex",
        justifyContent: "flex-end",
        textAlign: "right",
        marginTop: 5,
        marginBottom: 10,
    },
    cardPrice: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end",
        gap: 15,
    },
});

export default stylesPan;