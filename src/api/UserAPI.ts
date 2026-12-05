/**
 * File: UserApi.ts
 * Project: MyAppSQLite
 *
 * Description:
 * Provides database operations for managing user records
 * through the DbWrapSqlLite database library.
 *
 * Features:
 * - Retrieves all user records.
 * - Retrieves individual user records.
 * - Creates new user records.
 * - Updates existing user records.
 * - Deletes existing user records.
 * - Separates database operations from the user interface.
 */

import DbWrapSqlLite from "../components/lib/DbWrapSqlLite";
import { UserRecord } from "../model/User";

export default class UserApi {
    /**
     * getAll()
     *
     * Retrieves all user records from the users table.
     *
     * @returns Array of user records.
     */
    public static async getAll(): Promise<UserRecord[]> {
        const records = await DbWrapSqlLite.select<UserRecord>(
            "SELECT * FROM users"
        );

        return records;
    }

    /**
     * getById()
     *
     * Retrieves an individual user record by ID.
     *
     * @param id User identifier.
     * @returns User record or null if not found.
     */
    public static async getById(
        id: number
    ): Promise<UserRecord | null> {
        const records = await DbWrapSqlLite.select<UserRecord>(
            "SELECT * FROM users WHERE id = ?",
            [id]
        );

        const record = records[0] ?? null;

        return record;
    }

    /**
     * insert()
     *
     * Creates a new user record.
     *
     * @param name User's name.
     * @param email User's email address.
     * @param image User's associated image.
     * @returns Number of records inserted.
     */
    public static async insert(
        name: string,
        email: string,
        image: string = ""
    ): Promise<number> {
        const result = await DbWrapSqlLite.insert(
            "users",
            ["name", "email", "image"],
            [name, email, image]
        );

        return result.changes;
    }

    /**
     * update()
     *
     * Updates the name and email of an existing user record.
     *
     * @param id User identifier.
     * @param name User's name.
     * @param email User's email address.
     * @returns Number of records updated.
     */
    public static async update(
        id: number,
        name: string,
        email: string
    ): Promise<number> {
        const result = await DbWrapSqlLite.update(
            "users",
            ["name", "email"],
            [name, email],
            "id",
            id
        );

        return result.changes;
    }

    /**
     * delete()
     *
     * Deletes an existing user record.
     *
     * @param id User identifier.
     * @returns Number of records deleted.
     */
    public static async delete(
        id: number
    ): Promise<number> {
        const result = await DbWrapSqlLite.delete(
            "users",
            "id",
            id
        );

        return result.changes;
    }
}