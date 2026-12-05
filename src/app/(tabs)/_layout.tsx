/**
 * File: _layout.tsx
 * Project: MyAppSQLite
 *
 * Description:
 * Defines the tab-based navigation layout for the application.
 * Configures the available screens, navigation titles, icons,
 * and active tab appearance.
 *
 * Features:
 * - Provides tab-based navigation.
 * - Configures the Home and Settings screens.
 * - Displays FontAwesome navigation icons.
 * - Defines the active tab color.
 */

import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import type { ComponentProps } from "react";

/**
 * TabLayout()
 *
 * Defines and renders the application's tab navigation.
 * Configures each screen with its corresponding title
 * and navigation icon.
 *
 * @returns React component containing the tab navigator.
 */
export default function TabLayout() {
    return (
        <Tabs screenOptions={{ tabBarActiveTintColor: "#841617",tabBarShowLabel: false, }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    tabBarIcon: ({ color }) => (
                        <FontAwesome
                            size={28}
                            name="users"
                            color={(color ?? undefined) as ComponentProps<typeof FontAwesome>["color"]}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title: "Settings",
                    tabBarIcon: ({ color }) => (
                        <FontAwesome size={28} name="cog" color={(color ?? undefined) as ComponentProps<typeof FontAwesome>["color"]} />
                    ),
                }}
            />
        </Tabs>
    );
}