/**
 * File: modal.tsx
 * Project: MyAppSQLite
 *
 * Description:
 * Provides a modal form for creating and updating user records
 * through the UserApi interface.
 *
 * Features:
 * - Determines whether the form is in add or edit mode.
 * - Retrieves existing user information when editing.
 * - Creates new user records.
 * - Updates existing user records.
 * - Provides Save, Update, and Cancel actions.
 * - Returns to the previous screen upon successful completion.
 * - Maintains independence from the database implementation.
 */

import { router, Stack, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    Pressable,
    View,
    Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import UserApi from "../api/UserAPI";

/**
 * ItemModal()
 *
 * Displays a modal form for creating or editing a user record.
 * If a user ID is provided through the navigation parameters,
 * the existing record is loaded and edit mode is enabled.
 *
 * @returns React component containing the user entry form.dsaf
 */
export default function ItemModal() {
    // Get the user ID from the navigation parameters.
    const { id } = useLocalSearchParams();

    // Local form state.
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    // Local state for edit mode.
    const [editMode, setEditMode] = useState(false);

    /**
     * Determines the form mode whenever the user ID changes.
     * If an ID is provided, enables edit mode and retrieves
     * the existing user record.
     */
    React.useEffect(() => {
        if (id) {
            setEditMode(true);
            loadData();
        }
    }, [id]);

    /**
     * loadData()
     *
     * Retrieves an existing user record through UserApi
     * using the ID provided through the navigation parameters.
     * Populates the local form state with the retrieved values.
     *
     * @returns Promise<void>
     */
    const loadData = async () => {
        const result = await UserApi.getById(parseInt(id as string));

        setName(result?.name ?? "");
        setEmail(result?.email ?? "");
    };

    /**
     * handleSave()
     *
     * Creates a new user record through UserApi using
     * the current form values.
     * Returns to the previous screen upon successful insertion.
     * Logs any errors encountered during the operation.
     *
     * @returns Promise<void>
     */
    const handleSave = async () => {
        try {
            const response = await UserApi.insert(name, email);

            console.log("Item saved successfully:", response);
            router.back();
        } catch (error) {
            console.error("Error saving item:", error);
        }
    };

    /**
     * handleUpdate()
     *
     * Updates an existing user record through UserApi using
     * the current form values and the ID provided through
     * navigation parameters.
     * Returns to the previous screen upon successful update.
     * Logs any errors encountered during the operation.
     *
     * @returns Promise<void>
     */
    const handleUpdate = async () => {
        try {
            const response = await UserApi.update(
                parseInt(id as string),
                name,
                email
            );

            console.log("Item updated successfully:", response);
            router.back();
        } catch (error) {
            console.error("Error updating item:", error);
        }
    };

    return (
        <SafeAreaView style={styles.container}>

            <Image
                source={require("../../assets/images/background.png")}
                style={styles.backgroundImage}
                resizeMode="cover"
            />

            <Stack.Screen options={{ title: "Item Modal" }} />

            <View
                style={{
                    gap: 20,
                    marginVertical: 20,
                }}
            >
                <TextInput
                    placeholder="Name"
                    value={name}
                    onChangeText={(text) => setName(text)}
                    style={styles.textInput}
                />

                <TextInput
                    placeholder="Email"
                    value={email}
                    keyboardType="email-address"
                    onChangeText={(text) => setEmail(text)}
                    style={styles.textInput}
                />
            </View>

            <View style={{ flex: 1, flexDirection: "row", gap: 20 }}>
                <Pressable
                    onPress={async () => {
                        if (editMode) {
                            await handleUpdate();
                        } else {
                            await handleSave();
                        }
                    }}
                    style={[styles.button, { backgroundColor: "#841617" }]}
                >
                    <Text style={styles.buttonText}>
                        {editMode ? "Update" : "Save"}
                    </Text>
                </Pressable>
                <Pressable
                    onPress={() => router.back()}
                    style={[styles.button, { backgroundColor: "#841617" }]}
                >
                    <Text style={styles.buttonText}>Cancel</Text>
                </Pressable>

            </View>

        </SafeAreaView>
    );
}

/**
 * Component Styles
 *
 * Defines the presentation and layout of the modal form,
 * including its container, background image, text inputs,
 * and action buttons.
 */
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
    },
    backgroundImage: {
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
    },
    textInput: {
        borderWidth: 1,
        padding: 10,
        width: 300,
        borderRadius: 5,
        borderColor: "#FDF9D8",
        color:"#841617",
        backgroundColor:"white"
    },
    button: {
        height: 40,
        width: 100,
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 5,
    },
    buttonText: {
        fontWeight: "bold",
        color: "#FDF9D8",
    },
});