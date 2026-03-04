"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import Cookies from "js-cookie";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/oauth/token", {
        grant_type: "password",
        client_id: process.env.NEXT_PUBLIC_PASSPORT_CLIENT_ID,
        client_secret: process.env.NEXT_PUBLIC_PASSPORT_CLIENT_SECRET,
        username: email,
        password: password,
        scope: "",
      });

      // Save tokens in cookies
      Cookies.set("access_token", res.data.access_token, { secure: true });
      Cookies.set("refresh_token", res.data.refresh_token, { secure: true });

      router.push("/about");
    } catch (err: unknown) {
      const errorMessage = axios.isAxiosError(err)
        ? err.response?.data?.message
        : "Login failed";
      alert(errorMessage || "Login fa iled");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <br />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
