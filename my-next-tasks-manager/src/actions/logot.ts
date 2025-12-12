"use server";

import { cookies } from "next/headers";

export async function logoutUser() {
  try {
    await fetch("http://localhost:3001/auth/logout", {
      method: "POST",
      cache: "no-store",
    });

    const cookieStore = await cookies();
    cookieStore.delete('refreshToken');

    return { status: 'success' };
  } catch (error) {
    return { status: 'error' };
  }
}