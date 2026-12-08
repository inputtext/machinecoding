import React from "react";
import { createRoot } from "react-dom/client";
import { ClerkProvider } from "@clerk/react";
import App from "./App.jsx";
import "./styles.css";

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
const root = createRoot(document.getElementById("root"));

if (!publishableKey) {
  root.render(
    <main className="clerk-config-screen">
      <section>
        <h1>Connect your Clerk application</h1>
        <p>
          Add your Clerk publishable key to <code>client/.env</code> as
          <code> VITE_CLERK_PUBLISHABLE_KEY</code>, then restart the dev server.
        </p>
        <p>
          You can copy the variable name and placeholder from
          <code> client/.env.example</code>.
        </p>
      </section>
    </main>
  );
} else {
  root.render(
    <React.StrictMode>
      <ClerkProvider
        publishableKey={publishableKey}
        afterSignOutUrl="/"
        appearance={{
          variables: {
            colorPrimary: "#8271d4",
            colorBackground: "#fffefa",
            colorText: "#252431",
            colorTextSecondary: "#777483",
            borderRadius: "16px",
            fontFamily: "DM Sans, sans-serif",
          },
        }}
      >
        <App />
      </ClerkProvider>
    </React.StrictMode>
  );
}
