/**
 * File: settings.tsx
 * Project: MyAppSQLite
 *
 * Description:
 * Provides the application's Settings screen.
 */

import { Image, StyleSheet, Text, View } from "react-native";

/**
 * TabSettings()
 *
 * Renders the Settings screen.
 *
 * @returns React component.
 */
export default function TabSettings() {
    return (
        <View style={styles.container}>

            <Image
                source={require("../../../assets/images/Missing.png")}
                style={styles.backgroundImage}
                resizeMode="cover"
            />

            <View style={styles.message}>
                <Text style={styles.linkText}>Settings:All is right with the world!!</Text>
            </View>

        </View>
    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        padding: 20,
    },
    backgroundImage: {
        position: "absolute",
        width: "100%",
        height: "100%",
    },
    message: {
        borderStyle: "solid",
        borderColor: "black"
    },
    link: {
        marginTop: 15,
        paddingVertical: 15,
    },
    linkText: {
        color: "#841617",
        fontSize: 36,
        alignItems: "center",
        textDecorationLine: "underline",
    },
});