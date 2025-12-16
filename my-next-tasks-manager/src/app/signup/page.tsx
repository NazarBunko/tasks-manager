"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/store/auth.store";
import { theme } from "@/styles/theme";
import { registerUser } from "@/actions/signup";
import { customAlert } from "@/utils/notification";

export default function SignupPage() {
  const { t } = useTranslation();
  const router = useRouter();
  const setAuthState = useAuthStore((state) => state.setAuthState);

  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("Worker");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = await registerUser({
      username,
      email,
      password,
      confirmPassword,
      role,
    });

    if (result.status === "success" && result.user && result.accessToken) {
      customAlert(t("success") || "Success", "Signed up successfully!");

      setAuthState("authenticated", result.user, result.accessToken);

      router.push("/");
    } else {
      customAlert(
        t("error") || "Error",
        result.message || "Could not sign up. Please try again."
      );
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col items-center"
      style={{ background: theme.colors.background }}
    >
      <header
        className="w-full flex items-center justify-between px-4"
        style={{
          height: 70,
          background: theme.colors.primary,
        }}
      >
        <button onClick={() => router.push("/")}>
          <p
            className="text-[16px] font-medium"
            style={{ color: theme.colors.accent }}
          >
            {t("signup.header_home")}
          </p>
        </button>

        <p
          className="text-white font-bold"
          style={{ fontSize: theme.fontSizes.xl }}
        >
          {t("signup.header_title")}
        </p>

        <button onClick={() => router.push("/login")}>
          <p
            className="text-[16px] font-medium"
            style={{ color: theme.colors.accent }}
          >
            {t("signup.header_login")}
          </p>
        </button>
      </header>

      <main className="w-full flex flex-col items-center px-4 mt-10">
        <div
          className="w-full max-w-md p-6 rounded-2xl shadow-md"
          style={{ background: "#ffffff" }}
        >
          <h1
            className="text-center font-bold mb-6"
            style={{
              color: theme.colors.primary,
              fontSize: theme.fontSizes.xxxl,
            }}
          >
            {t("signup.form_title")}
          </h1>

          <form onSubmit={handleSignup} className="flex flex-col">
            <input
              type="text"
              placeholder={t("signup.full_name")}
              className="w-full border rounded-lg mb-4 px-4 py-3 text-[16px] 
                         focus:ring-2 focus:ring-blue-500 text-black placeholder-gray-400"
              style={{ borderColor: theme.colors.inputBorder }}
              value={username}
              onChange={(e) => setUserName(e.target.value)}
            />

            <input
              type="email"
              placeholder={t("signup.email")}
              className="w-full border rounded-lg mb-4 px-4 py-3 text-[16px] 
                         focus:ring-2 focus:ring-blue-500 text-black placeholder-gray-400"
              style={{ borderColor: theme.colors.inputBorder }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoCapitalize="none"
            />

            <input
              type="password"
              placeholder={t("signup.password")}
              className="w-full border rounded-lg mb-4 px-4 py-3 text-[16px] 
                         focus:ring-2 focus:ring-blue-500 text-black placeholder-gray-400"
              style={{ borderColor: theme.colors.inputBorder }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <input
              type="password"
              placeholder={t("signup.confirm_password")}
              className="w-full border rounded-lg mb-6 px-4 py-3 text-[16px] 
                         focus:ring-2 focus:ring-blue-500 text-black placeholder-gray-400"
              style={{ borderColor: theme.colors.inputBorder }}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            <div className="mb-8">
              <p
                className="text-center font-medium mb-2"
                style={{
                  color: theme.colors.primary,
                  fontSize: theme.fontSizes.md,
                }}
              >
                {t("signup.role_label")}
              </p>

              <div
                className="flex flex-row rounded-lg overflow-hidden shadow-sm"
                style={{ background: theme.colors.background }}
              >
                <button
                  type="button"
                  className={`flex-1 py-2 text-center text-sm font-medium transition ${
                    role === "Worker"
                      ? "bg-[#50FFA1] text-[#012333] font-bold shadow-md"
                      : "text-[#012333] hover:bg-gray-200"
                  }`}
                  onClick={() => setRole("Worker")}
                >
                  {t("signup.role_worker")}
                </button>

                <button
                  type="button"
                  className={`flex-1 py-2 text-center text-sm font-medium transition ${
                    role === "Employer"
                      ? "bg-[#50FFA1] text-[#012333] font-bold shadow-md"
                      : "text-[#012333] hover:bg-gray-200"
                  }`}
                  onClick={() => setRole("Employer")}
                >
                  {t("signup.role_employer")}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg text-white font-bold text-lg transition"
              style={{
                background: theme.colors.primary,
              }}
            >
              {t("signup.button")}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
