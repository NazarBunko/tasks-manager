"use server";

import { ISignUpData } from "@/types/signup-data";
import { cookies } from "next/headers";

export async function registerUser(formdata: ISignUpData) {
  const { username, email, password, confirmPassword, role } = formdata;
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  if (password !== confirmPassword) {
    return { status: "error", message: "Passwords do not match" };
  }

  try {
    const res = await fetch(`${baseUrl}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, email, password, role }),
      cache: "no-store",
    });

    if (!res.ok) {
      const errorData = await res.json();
      return {
        status: "error",
        message: errorData.message || "Registration error",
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
      message: "Registration success",
      accessToken: data.accessToken,
      user: data.user,
    };
  } catch (error) {
    return { status: "error", message: "Could not connect to the server" };
  }
}
