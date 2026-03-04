"use client";
import { useRouter } from "next/navigation";
import api from "@/lib/api";
import Cookies from "js-cookie";

const About = () => {
  const router = useRouter();

  const logout = async () => {
    try {
      // Call Laravel to revoke token
      await api.post("/logout");
    } catch (err) {
      console.log("Logout request failed", err);
    }

    // Remove tokens from cookies
    Cookies.remove("access_token");
    Cookies.remove("refresh_token");

    // Redirect to login page
    router.push("/login");
  };

  return <button onClick={logout}>Logout</button>;
};
export default About;
