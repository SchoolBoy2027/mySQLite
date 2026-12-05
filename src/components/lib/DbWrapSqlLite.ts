/**
 * File: DbWrapSqlLite.ts
 * Project: mySQL Lite
 * Author: John Cox 
 *
 * Description:
 * Manages the local SQLite database and provides
 * database operations for all application features.
 *
 * Features:
 * - Database initialization
 * - Automatic table creation
 * - Parameterized SQL statements
 * - Local persistent storage
 * - Offline CRUD operations
 */

import * as SQLite from "expo-sqlite";

export default class DbWrapSqlLite {
    private static db: SQLite.SQLiteDatabase;

    /**
     * initialize()
     *
     * Opens the specified SQLite database and initializes
     * the database schema.
     *
     * Reuses the existing database connection if already initialized.
     *
     * @param databaseName Name of the SQLite database file.
     * @param schema SQL statements defining the database schema.
     * @returns Promise<void>
     */
    public static async initialize(
        databaseName: string,
        schema: string
    ): Promise<void>
    {
        if (!this.db)
        {
            const database = await SQLite.openDatabaseAsync(databaseName);

            await database.execAsync("PRAGMA journal_mode = WAL;");
            await database.execAsync(schema);

            this.db = database;
        }
    }

    /**
     * execute()
     *
     * Executes a parameterized INSERT, UPDATE,
     * or DELETE statement.
     *
     * @param sql SQL statement.
     * @param params SQL parameter values.
     */
    public static async execute(
        sql: string,
        params: SQLite.SQLiteBindValue[] = []
    ): Promise<SQLite.SQLiteRunResult> {
        const result = await this.db.runAsync(
            sql,
            params
        );

        return result;
    }

    /**
     * select()
     *
     * Retrieves records using a parameterized query.
     *
     * @param sql SQL SELECT statement.
     * @param params SQL parameter values.
     */
    public static async select<T>(
        sql: string,
        params: SQLite.SQLiteBindValue[] = []
    ): Promise<T[]> {
        const records = await this.db.getAllAsync<T>(
            sql,
            params
        );

        return records;
    }

    /**
 * insert()
 *
 * Constructs and executes a parameterized SQL INSERT statement.
 *
 * @param tableName - Destination table name.
 * @param colNames - Single column name or array of column names.
 * @param values - Single value or array of values.
 * @returns SQLite execution result.
 */
    public static async insert(
        tableName: string,
        colNames: string | string[],
        values: SQLite.SQLiteBindValue | SQLite.SQLiteBindValue[]
    ): Promise<SQLite.SQLiteRunResult> {
        // Normalize column names to an array.
        if (!Array.isArray(colNames)) {
            colNames = [colNames];
        }

        // Normalize values to an array.
        if (!Array.isArray(values)) {
            values = [values];
        }

        // Validate the number of columns and values.
        if (colNames.length !== values.length || colNames.length === 0) {
            throw new Error("Invalid number of columns or values.");
        }

        // Validate the table name.
        if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(tableName)) {
            throw new Error("Invalid table name.");
        }

        // Validate the column names.
        for (const colName of colNames) {
            if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(colName)) {
                throw new Error("Invalid column name.");
            }
        }

        // Build the column and placeholder strings.
        const columns = colNames.join(", ");

        const placeholders = Array(colNames.length).fill("?");

        const placeholderString = placeholders.join(", ");

        // Construct the SQL statement.
        const sql = `
        INSERT INTO "${tableName}" (${columns})
        VALUES (${placeholderString})
    `;

        // Execute the parameterized statement.
        const result = await this.execute(sql, values);

        return result;
    }

    /**
     * update()
     *
     * Constructs and executes a parameterized SQL UPDATE statement.
     *
     * @param tableName - Destination table name.
     * @param colNames - Single column name or array of column names.
     * @param values - Single value or array of values.
     * @param colWhere - Single WHERE column or array of WHERE columns.
     * @param valWhere - Single WHERE value or array of WHERE values.
     * @returns SQLite execution result.
     */
    public static async update(
        tableName: string,
        colNames: string | string[],
        values: SQLite.SQLiteBindValue | SQLite.SQLiteBindValue[],
        colWhere: string | string[],
        valWhere: SQLite.SQLiteBindValue | SQLite.SQLiteBindValue[]
    ): Promise<SQLite.SQLiteRunResult> {
        // Normalize update column names.
        if (!Array.isArray(colNames)) {
            colNames = [colNames];
        }

        // Normalize update values.
        if (!Array.isArray(values)) {
            values = [values];
        }

        // Normalize WHERE column names.
        if (!Array.isArray(colWhere)) {
            colWhere = [colWhere];
        }

        // Normalize WHERE values.
        if (!Array.isArray(valWhere)) {
            valWhere = [valWhere];
        }

        // Validate update columns and values.
        if (colNames.length !== values.length || colNames.length === 0) {
            throw new Error("Invalid number of columns or values.");
        }

        // Validate WHERE columns and values.
        if (colWhere.length !== valWhere.length || colWhere.length === 0) {
            throw new Error("Invalid number of WHERE columns or values.");
        }

        // Validate the table name.
        if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(tableName)) {
            throw new Error("Invalid table name.");
        }

        // Validate update column names.
        for (const colName of colNames) {
            if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(colName)) {
                throw new Error("Invalid column name.");
            }
        }

        // Validate WHERE column names.
        for (const colName of colWhere) {
            if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(colName)) {
                throw new Error("Invalid WHERE column name.");
            }
        }

        // Build the SET clause.
        const setColumns: string[] = [];

        for (const colName of colNames) {
            setColumns.push(`"${colName}" = ?`);
        }

        const setClause = setColumns.join(", ");

        // Build the WHERE clause.
        const whereColumns: string[] = [];

        for (const colName of colWhere) {
            whereColumns.push(`"${colName}" IS ?`);
        }

        const whereClause = whereColumns.join(" AND ");

        // Combine the parameter arrays.
        const params = [...values, ...valWhere];

        // Construct the SQL statement.
        const sql = `
            UPDATE "${tableName}"
            SET ${setClause}
            WHERE ${whereClause}
        `;

        // Execute the parameterized statement.
        const result = await this.execute(sql, params);

        return result;
    }


    /**
     * delete()
     *
     * Constructs and executes a parameterized SQL DELETE statement.
     *
     * @param tableName - Destination table name.
     * @param colWhere - Single WHERE column or array of WHERE columns.
     * @param valWhere - Single WHERE value or array of WHERE values.
     * @returns SQLite execution result.
     */
    public static async delete(
        tableName: string,
        colWhere: string | string[],
        valWhere: SQLite.SQLiteBindValue | SQLite.SQLiteBindValue[]
    ): Promise<SQLite.SQLiteRunResult> {
        // Normalize WHERE column names.
        if (!Array.isArray(colWhere)) {
            colWhere = [colWhere];
        }

        // Normalize WHERE values.
        if (!Array.isArray(valWhere)) {
            valWhere = [valWhere];
        }

        // Validate WHERE columns and values.
        if (colWhere.length !== valWhere.length || colWhere.length === 0) {
            throw new Error("Invalid number of WHERE columns or values.");
        }

        // Validate the table name.
        if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(tableName)) {
            throw new Error("Invalid table name.");
        }

        // Validate WHERE column names.
        for (const colName of colWhere) {
            if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(colName)) {
                throw new Error("Invalid WHERE column name.");
            }
        }

        // Build the WHERE clause.
        const whereColumns: string[] = [];

        for (const colName of colWhere) {
            whereColumns.push(`"${colName}" IS ?`);
        }

        const whereClause = whereColumns.join(" AND ");

        // Construct the SQL statement.
        const sql = `
            DELETE FROM "${tableName}"
            WHERE ${whereClause}
        `;

        // Execute the parameterized statement.
        const result = await this.execute(sql, valWhere);

        return result;
    }
}