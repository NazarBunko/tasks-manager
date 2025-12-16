"use client";

import React from "react";
import { useAuthStore } from "@/store/auth.store";
import { useRouter } from "next/navigation";
import { logoutUser } from "@/actions/loguot";
import { useTranslation } from "react-i18next";

const AuthButtons: React.FC = () => {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <div className="flex space-x-2 mr-6">
      <button
        className="bg-white text-[#012333] font-bold text-sm rounded-md h-10 w-20 transition-colors duration-200 hover:bg-gray-100"
        onClick={() => router.push("/login")}
      >
        {t("auth.login") || "Login"}
      </button>
      <button
        className="bg-[#50FFA1] text-[#012333] font-bold text-sm rounded-md h-10 w-30 transition-colors duration-200 hover:bg-[#40E0A1]"
        onClick={() => router.push("/signup")}
      >
        {t("auth.signup") || "Sign Up"}
      </button>
    </div>
  );
};

const LogoutButton: React.FC = () => {
  const router = useRouter();
  const setAuthState = useAuthStore((state) => state.setAuthState);
  const { t } = useTranslation();

  const handleLogout = async () => {
    const result = await logoutUser();

    if (result?.status === "error") {
      alert(t("error_logout") || "Could not log out. Please try again.");
      return;
    }

    setAuthState("unauthenticated", null, null);
    router.push("/");
  };

  return (
    <div className="flex justify-end mr-6">
      <button
        className="bg-transparent border border-[#50FFA1] text-[#50FFA1] font-bold text-sm rounded-md h-10 w-20 transition-colors duration-200 hover:bg-[#50FFA1]/10"
        onClick={handleLogout}
        type="button"
      >
        {t("action_logout") || "Log out"}
      </button>
    </div>
  );
};

export default function MainHeader() {
  const { status } = useAuthStore();

  return (
    <div className="w-full h-[70px] bg-[#012333] pt-[32px] flex items-end justify-between">
      <h1 className="text-[40px] text-[#50FFA1] font-bold mb-2 ml-3">LOGO</h1>

      <div className="mb-2">
        {status === "authenticated" ? <LogoutButton /> : <AuthButtons />}
      </div>
    </div>
  );
}
