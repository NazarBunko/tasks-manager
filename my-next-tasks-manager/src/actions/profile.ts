"use server";

export async function updateUserProfile(accessToken: string, name: string) {
  try {
    const res = await fetch("http://localhost:3001/users/profile", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`
      },
      body: JSON.stringify({ username: name }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      return { status: "error", message: errorData.message || "Помилка оновлення" };
    }

    const data = await res.json();
    return { status: "success", user: data };

  } catch (error) {
    return { status: "error", message: "Не вдалося з'єднатися з сервером" };
  }
}

export async function changeUserPassword(accessToken: string, oldPassword: string, newPassword: string) {
  try {
    const res = await fetch("http://localhost:3001/users/password", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${accessToken}`
      },
      body: JSON.stringify({ 
        oldPassword: oldPassword, 
        newPassword: newPassword 
      }),
    });

    if (!res.ok) {
      const errorData = await res.json();
      return { status: "error", message: errorData.message || "Помилка зміни пароля" };
    }

    return { status: "success" };

  } catch (error) {
    return { status: "error", message: "Не вдалося з'єднатися з сервером" };
  }
}