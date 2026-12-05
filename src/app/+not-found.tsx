/**
 * File: +not-found.tsx
 * Project: MyAppSQLite
 *
 * Description:
 * Provides the fallback screen displayed when a requested
 * navigation route does not exist.
 *
 * Expo Router Naming Convention:
 * The filename "+not-found.tsx" is a reserved filename
 * recognized automatically by Expo Router.
 *
 * Expo Router uses file-based routing, where filenames
 * and directory structures define application routes.
 * Files beginning with "+" provide special framework
 * functionality rather than conventional named routes.
 *
 * IMPORTANT:
 * Do not rename this file. Renaming it to "not_found.tsx"
 * or "NotFound.tsx" causes Expo Router to treat it as a
 * conventional route rather than an automatic fallback.
 */
import { Link, Stack } from "expo-router";
import { StyleSheet, View, Text, Image } from "react-native";

export default function NotFoundScreen() {
    return (
        <>
            <Stack.Screen options={{ title: "Oops!" }} />

            <View style={styles.container}>
                <Image
                    source={require("../../assets/images/Missing.png")}
                    style={styles.backgroundImage}
                    resizeMode="cover"
                />

                <Text style={styles.message}>
                    This screen doesn't exist.
                </Text>

                <Link href="/" style={styles.link}>
                    <Text style={styles.linkText}>
                        Go to home screen!
                    </Text>
                </Link>
            </View>
        </>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
    backgroundImage: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
    },
    message: {
        color: "#FFFFFF",
        fontSize: 20,
        fontWeight: "bold",
        textAlign: "center",
    },
    link: {
        marginTop: 15,
        paddingVertical: 15,
    },
    linkText: {
        color: "#FFFFFF",
        fontSize: 16,
        textDecorationLine: "underline",
    },
});