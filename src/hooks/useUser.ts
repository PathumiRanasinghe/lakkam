"use client";

import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

type DecodedToken = {
  userId: string;
  firstName: string;
  exp: number;
};

export default function useUser() {
  const [user, setUser] = useState<DecodedToken | null>(null);

  useEffect(() => {

    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (!token) {
        console.log("No token found");
        return;
      }

      try {
        const decoded = jwtDecode<DecodedToken>(token);
        setUser(decoded); 
      } catch (err) {
        console.error("Invalid token:", err);
      }
    } else {
      console.log("Not running in browser");
    }
  }, []);


  return user;
}
