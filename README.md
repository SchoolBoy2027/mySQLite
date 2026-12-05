
# MyAppSQLite Overview

MyAppSQLite is an Expo React Native application developed
to demonstrate local database management using SQLite
and TypeScript.  

Styling is based on Crimson and Creme colors of OU.  

The primary focus of this project is the development of
**DbWrapSqlLite.ts**, a reusable, application-independent
database wrapper that simplifies SQLite database operations.

The application serves as a functional demonstration
and testing environment for the database wrapper.

## DbWrapSqlLite.ts

The DbWrapSqlLite class provides a centralized interface
between application-specific APIs and the underlying
SQLite database engine.

### Design Objectives

- Simplify SQLite database operations.
- Centralize database initialization and access.
- Support standard CRUD operations.
- Support parameterized SQL queries.
- Separate database operations from the user interface.
- Minimize application dependency on the database engine.
- Provide a reusable library for future applications.

## Application Architecture


React Native Screens
        |
        v
Application API (UserApi)
        |
        v
DbWrapSqlLite.ts
        |
        v
Expo SQLite
        |
        v
Local SQLite Database


## Expo Router File and Directory Conventions

Expo Router uses file-based routing, where the files and directory
structure within the `app/` directory define the application's
navigation structure.

Unlike traditional React Navigation, routes are automatically
discovered based on framework-defined naming conventions.

### Reserved File and Directory Names

| Name | Description |
|---|---|
| `index.tsx` | Default route within a directory. |
| `_layout.tsx` | Defines the navigation layout for a directory. The root layout also serves as the application initialization point. |
| `+not-found.tsx` | Fallback screen displayed when a requested route does not exist. |
| `+html.tsx` | Defines the custom HTML document structure for web applications. |
| `+native-intent.tsx` | Handles and redirects incoming native application links. |
| `[id].tsx` | Defines a dynamic route containing a navigation parameter. |
| `(tabs)/` | Defines a route group without adding a segment to the URL. |

### Special File Naming

Files beginning with the `+` prefix provide special functionality
recognized by Expo Router.

For example, `+not-found.tsx` is automatically recognized as the
fallback screen for unmatched navigation routes.

Renaming this file to `not_found.tsx` or `NotFound.tsx` removes
its special behavior and causes it to be treated as a conventional
navigation route.

Reserved filenames should not be changed to accommodate individual
developer naming preferences.

### Application Directory Organization

The `app/` directory should contain only application screens,
navigation layouts, and special Expo Router files.

Non-navigation files should reside outside the `app/` directory
to prevent Expo Router from interpreting them as application routes.

Recommended project structure:

| Directory | Responsibility |
|---|---|
| `app/` | Application screens and navigation layouts. |
| `api/` | Application-specific data access operations. |
| `Model/` | Data structures and interfaces. |
| `lib/` | Reusable, application-independent libraries. |
| `components/` | Reusable user interface components. |
| `testdata/` | Sample data for application testing. |
| `assets/` | Images, fonts, and other application resources. |

This separation promotes maintainability, reusability, and
separation of responsibilities while preventing unintended
navigation routes.

### Reference

[Expo Router Documentation](https://docs.expo.dev/router/introduction/)






# Welcome to your Expo app 👋  

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

npx expo install @expo/vector-icons
import FontAwesome from "@expo/vector-icons/FontAwesome";


npx expo install expo-sqlite
import { useSQLiteContext } from "expo-sqlite";  

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
