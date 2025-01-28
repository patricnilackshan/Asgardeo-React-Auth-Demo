# Asgardeo Authentication with Vite

This project demonstrates how to implement user authentication in a React application using the [Asgardeo Authentication SDK](https://wso2.com/asgardeo/docs/guides/). It is built with **React** and **Vite** for a lightweight and fast development experience.

---

## Features

- User authentication with Asgardeo
- Login and Logout functionality
- Context-based authentication state management

---

## Prerequisites

1. An [Asgardeo account](https://wso2.com/asgardeo/).
2. A registered **OIDC application** in your Asgardeo account.
3. Node.js installed on your machine (version >= 14.x).

---

## Configuration

Before running the application, configure the Asgardeo settings in `authConfig.jsx`:

```javascript
export const asgardeoConfig = {
  signInRedirectURL: "http://localhost:5173/", // Update to your app's sign-in redirect URL
  signOutRedirectURL: "http://localhost:5173/", // Update to your app's sign-out redirect URL
  clientID: "", // Add your Asgardeo OIDC app's client ID
  baseUrl: "", // Add your Asgardeo tenant's base URL (e.g., https://api.asgardeo.io/t/<tenant-name>)
  scope: ["openid", "profile"], // Define the scopes you need
};
```

## Getting Started

### Clone the Repository

```bash
git clone https://github.com/your-username/asgardeo-auth-vite-app.git

cd asgardeo-auth-vite-app
```

### Install Dependencies

```bash
npm install
```

### Start the Development Server

```bash
npm run dev
```

Visit http://localhost:5173 to view the app in your browser.
