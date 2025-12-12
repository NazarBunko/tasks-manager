"use client";

import React from "react";
import LanguageSwitcher from "@/components/UI/LanguageSwitcher";
import { useAccount } from "@/hooks/useAccount";

export default function AccountScreen() {
  const {
    user,
    status,
    name,
    setName,
    role,
    isSavingProfile,
    handleUpdateProfile,
    oldPassword,
    setOldPassword,
    newPassword,
    setNewPassword,
    confirmNewPassword,
    setConfirmNewPassword,
    isUpdatingPassword,
    handleUpdatePassword,
    confirmLogout,
    navigateToLogin,
    t
  } = useAccount();

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
        <div className="w-full max-w-sm rounded-xl bg-white p-10 text-center shadow-lg">
          <p className="text-lg font-semibold text-gray-700">
            {t("loading_profile") || "Loading..."}
          </p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
        <div className="w-full max-w-sm rounded-xl bg-white p-10 text-center shadow-lg">
          <p className="mb-6 text-xl font-semibold text-[#012333]">
            {t("auth_please_login") || "Please log in."}
          </p>
          <button
            className="w-full rounded-lg bg-[#012333] py-3 font-bold text-white transition duration-200 hover:bg-[#003347]"
            onClick={navigateToLogin}
          >
            {t("button_login") || "Log In"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-25">
      <div className="mx-auto max-w-xl p-4 sm:p-6 lg:p-8">
        <h1 className="mb-6 pt-10 text-3xl font-extrabold text-gray-900">
          {t("header_account_settings") || "Account Settings"}
        </h1>
        
        <div className="space-y-6 rounded-xl bg-white p-6 shadow-lg">
          
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
            <p className="text-sm font-medium text-blue-700">
              {t("label_email") || "Email"}:
            </p>
            <p className="text-lg font-semibold text-blue-900 break-all">
              {user.email}
            </p>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              {t("label_username") || "Username"}
            </label>
            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-[#50FFA1] focus:ring-[#50FFA1]"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t("placeholder_username") || "Username"}
            />
          </div>

          <div className="rounded-lg border border-green-200 bg-green-50 p-4">
            <p className="text-sm font-medium text-green-700">
              {t("label_role") || "Role"}:
            </p>
            <p className="text-lg font-semibold text-green-900">
              {role ? t(`role_${role.toLowerCase()}`) || role : "N/A"}
            </p>
          </div>

          <LanguageSwitcher />

          <button
            className="w-full rounded-lg bg-[#012333] py-3 font-bold text-white transition duration-200 hover:bg-[#003347] disabled:opacity-70"
            onClick={handleUpdateProfile}
            disabled={isSavingProfile}
          >
            {isSavingProfile
              ? t("action_saving") || "Saving..."
              : t("action_save_profile") || "SAVE PROFILE"}
          </button>

          <div className="border-t border-gray-100 my-6"></div>

          <h2 className="text-xl font-bold text-gray-800">
            {t("settings_change_password") || "Change Password"}
          </h2>

          <div className="space-y-4">
            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-[#50FFA1] focus:ring-[#50FFA1]"
              type="password"
              placeholder={t("placeholder_old_password") || "Current Password"}
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />

            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-[#50FFA1] focus:ring-[#50FFA1]"
              type="password"
              placeholder={t("placeholder_new_password") || "New Password"}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <input
              className="w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-900 outline-none focus:border-[#50FFA1] focus:ring-[#50FFA1]"
              type="password"
              placeholder={t("placeholder_confirm_password") || "Confirm Password"}
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
            />

            <button
              className="w-full rounded-lg bg-[#012333] py-3 font-bold text-white transition duration-200 hover:bg-[#003347] disabled:opacity-50"
              onClick={handleUpdatePassword}
              disabled={isUpdatingPassword}
            >
              {isUpdatingPassword
                ? t("action_changing_password") || "Updating..."
                : t("action_change_password") || "CHANGE PASSWORD"}
            </button>
          </div>

          <div className="border-t border-gray-100 my-4"></div>

          <button
            className="w-full rounded-lg border-2 border-red-500 py-3 font-bold text-red-500 transition duration-200 hover:bg-red-50 hover:text-red-600"
            onClick={confirmLogout}
          >
            {t("action_logout") || "LOGOUT"}
          </button>
        </div>
      </div>
    </div>
  );
}