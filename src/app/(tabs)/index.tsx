/**
 * File: index.tsx
 * Project: MyAppSQLite
 *
 * Description:
 * Provides the home screen for displaying and managing
 * user records through the UserApi interface.
 *
 * Features:
 * - Retrieves existing user records through UserApi.
 * - Displays user names and email addresses.
 * - Refreshes the user list when the screen receives focus.
 * - Provides navigation to create new user records.
 * - Provides navigation to edit existing user records.
 * - Provides deletion of existing user records.
 * - Maintains independence from the database implementation.
 */

import FontAwesome from "@expo/vector-icons/FontAwesome";
import { router, Stack, useFocusEffect } from "expo-router";
import React, { useCallback } from "react";
import {
    FlatList,
    Image,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import UserApi from "../../api/UserAPI";
import { UserRecord } from "../../model/User";

/**
 * TabHome()
 *
 * Displays a list of existing user records and provides
 * controls for creating, editing, and deleting records.
 *
 * @returns React component containing the user list.
 */
export default function TabHome() {

    // Local state containing the retrieved user records.
    const [data, setData] = React.useState<UserRecord[]>([]);

    /**
     * Refreshes the user records whenever the screen
     * receives focus, including when returning from
     * the add or edit modal.
     */
    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    /**
     * headerRight()
     *
     * Generates the add button displayed on the right
     * side of the navigation header.
     * Opens the modal for creating a new user record.
     *
     * @returns React component containing the add button.
     */
    const headerRight = () => (
        <Pressable
            onPress={() => router.push("/modal")}
            style={{ marginRight: 10 }}
        >
            <FontAwesome
                name="plus-circle"
                size={48}
                color="#841617"
            />
        </Pressable>
    );

    /**
     * loadData()
     *
     * Retrieves all user records through UserApi
     * and updates the local state used to populate
     * the displayed user list.
     *
     * @returns Promise<void>
     */
    const loadData = async () => {
        const result = await UserApi.getAll();
        setData(result);
    };

    return (
        <View style={styles.container}>

            <Image
                source={require("../../../assets/images/background.png")}
                style={styles.backgroundImage}
                resizeMode="cover"
            />

            <Stack.Screen options={{ headerRight }} />

            <FlatList
                data={data}
                renderItem={({
                    item,
                }: {
                    item: UserRecord;
                }) => (
                    <View style={styles.card}>
                        <View
                            style={{
                                flexDirection: "row",
                                justifyContent: "space-between",
                            }}
                        >
                            <View>
                                <Text style={{ fontSize: 18 }}>{item.name}</Text>
                                <Text style={{ fontSize: 18 }}>{item.email}</Text>
                            </View>

                            <View style={styles.buttonRow}>

                                <Pressable
                                    onPress={() => {
                                        router.push(`/modal?id=${item.id}`);
                                    }}
                                    style={styles.editButton}
                                    accessibilityLabel="Edit user"
                                >
                                    <FontAwesome
                                        name="edit"
                                        size={20}
                                        color="#841617"
                                    />
                                </Pressable>

                                <Pressable
                                    onPress={async () => {
                                        await UserApi.delete(item.id);
                                        await loadData();
                                    }}
                                    style={styles.deleteButton}
                                    accessibilityLabel="Delete user"
                                >
                                    <FontAwesome
                                        name="trash"
                                        size={20}
                                        color="#FDF9D8"
                                    />
                                </Pressable>

                            </View>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

/**
 * Component Styles
 *
 * Defines the presentation of the background image
 * and user record action buttons, including dimensions,
 * alignment, and background colors.
 */
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    card: {
        padding: 10,
        marginHorizontal: 10,
        marginVertical: 5,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#841617",
        borderRadius: 5,
        fontSize: 14,
    },
    backgroundImage: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
    },
    buttonRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },
    editButton: {
        height: 30,
        width: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        backgroundColor: "#FDF9D8",
    },
    deleteButton: {
        height: 30,
        width: 40,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
        backgroundColor: "#841617",
    },
});