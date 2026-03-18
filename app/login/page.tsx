"use client";

import { useState } from "react";
import { auth } from "@/lib/firebase";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
} from "firebase/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔥 Google Login
  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      alert("Google Login Successful 🚀");
      window.location.href = "/";
    } catch (error) {
      console.log(error);
      alert("Login Failed");
    }
  };

  // 🔥 Email Login
  const handleEmailLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful 🚀");
      window.location.href = "/";
    } catch (error) {
      console.log(error);
      alert("Invalid credentials");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        paddingRight: "600px",
        background: "linear-gradient(135deg, #fff5f5 0%, #ffe3e3 100%)",
      }}
    >
      <div
        style={{
          width: "320px",
          padding: "24px",
          background: "rgba(255,255,255,0.9)",
          borderRadius: "16px",
          boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
          border: "1px solid #eee",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#e11d48", fontSize: "28px" }}>
          FoodBlaze
        </h1>

        <p style={{ textAlign: "center", color: "#6b7280", marginBottom: "20px" }}>
          Welcome back 👋
        </p>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
            border: "1px solid #ddd",
          }}
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "8px",
            border: "1px solid #ddd",
          }}
        />

        {/* Login Button */}
        <button
          onClick={handleEmailLogin}
          style={{
            width: "100%",
            padding: "10px",
            background: "#ef4444",
            color: "white",
            border: "none",
            borderRadius: "8px",
            marginBottom: "15px",
            cursor: "pointer",
          }}
        >
          Login
        </button>

        {/* Divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            margin: "15px 0",
          }}
        >
          <div style={{ flex: 1, height: "1px", background: "#ddd" }}></div>
          <span style={{ margin: "0 10px", color: "#888" }}>OR</span>
          <div style={{ flex: 1, height: "1px", background: "#ddd" }}></div>
        </div>

        {/* Google Button */}
        <button
          onClick={handleGoogleLogin}
          style={{
            width: "100%",
            padding: "10px",
            background: "white",
            border: "1px solid #ddd",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Continue with Google
        </button>

        {/* Signup */}
        <p style={{ textAlign: "center", marginTop: "15px", fontSize: "14px" }}>
          Don't have an account?{" "}
          <span style={{ color: "#ef4444", cursor: "pointer" }}>
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}