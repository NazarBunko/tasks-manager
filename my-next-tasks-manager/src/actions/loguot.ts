"use server";

import { cookies } from "next/headers";

export async function logoutUser() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  try {
    await fetch(`${baseUrl}/auth/logout`, {
      method: "POST",
      cache: "no-store",
    });

    const cookieStore = await cookies();
    cookieStore.delete("refreshToken");

    return { status: "success" };
  } catch (error) {
    return { status: "error" };
  }
}