import React from "react";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-vault-bg text-vault-text">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#17171f",
            color: "#e4e4e7",
            border: "1px solid #26262f",
            fontSize: "14px",
          },
          success: { iconTheme: { primary: "#22c55e", secondary: "#17171f" } },
          error: { iconTheme: { primary: "#ef4444", secondary: "#17171f" } },
        }}
      />

      <Navbar />

      <main className="flex-1">
        <AppRoutes />
      </main>

      <Footer />
    </div>
  );
}

export default App;
