/**
 * File: _layout.tsx
 * Project: MyAppSQLite
 *
 * Description:
 * Provides the root application layout and initializes
 * the local SQLite database through DbWrapSqlLite.
 * Configures the application's primary navigation
 * structure and status bar.
 *
 * Features:
 * - Initializes the SQLite database connection.
 * - Defines the application database schema.
 * - Creates required database tables if they do not exist.
 * - Waits for database initialization before rendering screens.
 * - Configures stack-based navigation.
 * - Configures tab and modal screen navigation.
 * - Configures the application status bar.
 */

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import DbWrapSqlLite from "../components/lib/DbWrapSqlLite";

/**
 * createDbIfNeeded()
 *
 * Defines the application database schema and initializes
 * the database through the DbWrapSqlLite library.
 *
 * Existing tables and stored records are preserved.
 *
 * @returns Promise<void>
 */
const createDbIfNeeded = async (): Promise<void> => {
  const schema = `
        CREATE TABLE IF NOT EXISTS users
        (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT,
            email TEXT,
            image TEXT
        );
    `;

  await DbWrapSqlLite.initialize("test.db", schema);
};

/**
 * RootLayout()
 *
 * Defines the root layout of the application.
 *
 * Initializes the database before rendering the primary
 * navigation stack, including the tab layout,
 * not-found screen, and modal screen.
 *
 * @returns React component containing the root application layout.
 */
export default function RootLayout() {
  const [databaseReady, setDatabaseReady] = useState(false);

  /**
   * Initializes the database when the root layout mounts.
   */
  useEffect(() => {
    initializeDatabase();
  }, []);

  /**
   * initializeDatabase()
   *
   * Initializes the application database and enables
   * navigation upon successful completion.
   *
   * @returns Promise<void>
   */
  const initializeDatabase = async (): Promise<void> => {
    try {
      await createDbIfNeeded();
      setDatabaseReady(true);
    }
    catch (error) {
      console.error("Error initializing database:", error);
    }
  };

  return (
    <>
      {databaseReady && (
        <Stack>
          <Stack.Screen
            name="(tabs)"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="+not-found" />
          <Stack.Screen
            name="modal"
            options={{
              presentation: "modal",
            }}
          />
        </Stack>
      )}
      <StatusBar style="auto" />
    </>
  );
}