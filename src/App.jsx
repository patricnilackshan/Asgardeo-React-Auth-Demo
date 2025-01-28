import React, { useEffect, useState } from "react";
import { AuthProvider, useAuthContext } from "@asgardeo/auth-react";
import { asgardeoConfig } from "./config/asgardeoConfig";

const App = () => {
  const { state, signIn, signOut } = useAuthContext();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (state.isAuthenticated) {
      setIsAuthenticated(true);
      console.log(state);
    } else {
      setIsAuthenticated(false);
      console.log(state);
    }
  }, [state]);

  return (
    <div className="App">
      <h1>Asgardeo Authentication with Vite</h1>
      {isAuthenticated ? (
        (console.log(state),
        (
          <>
            <p>Welcome, {state?.username || "User"}!</p>
            <button onClick={() => signOut()}>Sign Out</button>
          </>
        ))
      ) : (
        <>
          <p>Please log in to continue.</p>
          <button onClick={() => signIn()}>Sign In</button>
        </>
      )}
    </div>
  );
};

// Wrap the App with AuthProvider to give access to authentication context
const AppWrapper = () => {
  return (
    <AuthProvider config={asgardeoConfig}>
      <App />
    </AuthProvider>
  );
};

export default AppWrapper;
