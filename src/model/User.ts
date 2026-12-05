/**
 * File: User.ts
 * Project: MyAppSQLite
 *
 * Description:
 * Defines the data structure for user records stored
 * in the local SQLite database.
 *
 * Features:
 * - Provides a strongly typed user record interface.
 * - Defines the fields associated with the users table.
 * - Provides a common data structure for application
 *   screens and UserAPI.
 */

/**
 * UserRecord
 *
 * Represents a user record in the users database table.
 *
 * @property id - Unique, auto-generated user identifier.
 * @property name - User's name.
 * @property email - User's email address.
 * @property image - User's associated image.
 */
export interface UserRecord
{
    id: number;
    name: string | null;
    email: string | null;
    image: string | null;
}