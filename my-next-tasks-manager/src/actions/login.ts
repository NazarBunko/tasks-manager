"use server";

import { ILogInData } from "@/types/login-data";
import { cookies } from "next/headers";

export async function loginUser(formdata: ILogInData) {
  const { email, password } = formdata;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  try {
    const res = await fetch(`${baseUrl}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    });

    if (!res.ok) {
      const errorData = await res.json();
      return {
        status: "error",
        message: errorData.message || "Error logging in",
      };
    }

    const data = await res.json();
    const setCookieHeader = res.headers.get("set-cookie");

    if (setCookieHeader) {
      const cookieValue = setCookieHeader.split(";")[0].split("=")[1];
      const cookieStore = await cookies();

      cookieStore.set({
        name: "refreshToken",
        value: cookieValue,
        httpOnly: true,
        path: "/",
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60,
      });
    }

    return {
      status: "success",
      message: "Login successful",
      accessToken: data.accessToken,
      user: data.user,
    };
  } catch (error) {
    console.error("Login error:", error);
    return { status: "error", message: "Connection failed" };
  }
}
