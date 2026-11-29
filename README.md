<div align="center">

# Asgardeo Auth Demo

A minimal React + Vite single-page app that shows OpenID Connect sign-in and sign-out with Asgardeo, using the official Asgardeo React SDK.

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![OpenID](https://img.shields.io/badge/OpenID_Connect-F78C40?style=flat-square&logo=openid&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

</div>

## Overview

A personal reference project for adding user authentication to a React SPA with [Asgardeo](https://wso2.com/asgardeo/), WSO2's identity-as-a-service platform. The app wraps the component tree in the SDK's `AuthProvider`, reads the authentication state through `useAuthContext()`, and switches between a sign-in prompt and a personalized welcome with a sign-out button.

## Features

- OIDC sign-in and sign-out through Asgardeo's hosted login (`signIn()` / `signOut()`)
- Context-based authentication state with `AuthProvider` and `useAuthContext()` from `@asgardeo/auth-react`
- Welcome message showing the authenticated user's username
- All Asgardeo settings kept in one file (`src/config/asgardeoConfig.jsx`)
- Vite dev server with ESLint 9 configuration

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite 6 |
| Auth | Asgardeo, `@asgardeo/auth-react` 5 (OIDC, scopes `openid` and `profile`) |
| Tooling | ESLint 9 |

## Getting Started

### Prerequisites
- Node.js and npm
- An [Asgardeo](https://wso2.com/asgardeo/) organization with a registered single-page (OIDC) application. Add `http://localhost:5173/` as an authorized redirect URL and allowed origin.

### Installation & Run
```bash
git clone https://github.com/patricnilackshan/Asgardeo-React-Auth-Demo.git
cd Asgardeo-React-Auth-Demo
npm install
# edit src/config/asgardeoConfig.jsx (see Configuration)
npm run dev
```

Open http://localhost:5173 and click **Sign In**.

### Configuration

Set your Asgardeo application details in `src/config/asgardeoConfig.jsx`:

```javascript
export const asgardeoConfig = {
  signInRedirectURL: "http://localhost:5173/", // sign-in redirect URL
  signOutRedirectURL: "http://localhost:5173/", // sign-out redirect URL
  clientID: "",  // your Asgardeo application's client ID
  baseUrl: "",   // your organization's base URL, e.g. https://api.asgardeo.io/t/<org-name>
  scope: ["openid", "profile"],
};
```

| Key | Description |
|-----|-------------|
| `signInRedirectURL` / `signOutRedirectURL` | Where Asgardeo redirects after sign-in and sign-out. These must match the application settings in Asgardeo. |
| `clientID` | Client ID of the Asgardeo SPA application |
| `baseUrl` | Asgardeo organization base URL |
| `scope` | OIDC scopes to request |

## Project Structure

```
Asgardeo-React-Auth-Demo/
├── src/
│   ├── App.jsx                  # AuthProvider wrapper and sign-in/sign-out UI
│   ├── main.jsx                 # React entry point
│   └── config/
│       └── asgardeoConfig.jsx   # Asgardeo client configuration
├── index.html
├── vite.config.js
└── eslint.config.js
```

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

## Author

**Patric Nilackshan** — [GitHub](https://github.com/patricnilackshan) · [LinkedIn](https://linkedin.com/in/patricnilackshan)
