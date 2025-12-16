"use server";

export async function updateUserProfile(accessToken: string, name: string) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  try {
    const res = await fetch(`${baseUrl}/users/profile`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ username: name }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      return {
        status: "error",
        message: errorData.message || "Помилка оновлення",
      };
    }

    const data = await res.json();
    return { status: "success", user: data };
  } catch (error) {
    return { status: "error", message: "Не вдалося з'єднатися з сервером" };
  }
}

export async function changeUserPassword(
  accessToken: string,
  oldPassword: string,
  newPassword: string
) {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;

  try {
    const res = await fetch(`${baseUrl}/users/password`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        oldPassword: oldPassword,
        newPassword: newPassword,
      }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      return {
        status: "error",
        message: errorData.message || "Помилка зміни пароля",
      };
    }

    return { status: "success" };
  } catch (error) {
    return { status: "error", message: "Не вдалося з'єднатися з сервером" };
  }
}
