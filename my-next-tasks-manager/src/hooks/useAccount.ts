import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth.store";
import { useTranslation } from "react-i18next";
import { updateUserProfile, changeUserPassword } from "@/actions/profile";
import { logoutUser } from "@/actions/logot";

export const useAccount = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const {
    user,
    accessToken,
    status,
    setAuthState,
    logout: storeLogout,
  } = useAuthStore();

  const [name, setName] = useState("");
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  useEffect(() => {
    const loadUserData = async () => {
      if (user?.username) {
        
        setName(user.username);
      }
    };
  
    loadUserData();
  }, [user]);

  const customAlert = (
    title: string,
    message: string,
    onConfirm?: () => void
  ) => {
    if (typeof window !== "undefined") {
      setTimeout(() => {
        if (window.confirm(`${title}\n\n${message}`)) {
          if (onConfirm) onConfirm();
        }
      }, 100);
    }
  };

  const handleUpdateProfile = async () => {
    if (!name.trim()) {
      customAlert(t("error_input"), t("error_name_required"));
      return;
    }

    if (!accessToken) {
      customAlert("Error", "You are not authenticated");
      return;
    }

    setIsSavingProfile(true);
    const result = await updateUserProfile(accessToken, name);
    setIsSavingProfile(false);

    if (result.status === "success" && result.user && user) {
      setAuthState("authenticated", { ...user, username: name }, accessToken);
      customAlert(t("success"), t("success_profile_updated"));
    } else {
      customAlert(t("error_update_profile"), result.message || "");
    }
  };

  const handleUpdatePassword = async () => {
    if (!oldPassword) {
      customAlert(t("error_input"), "Please enter your current password");
      return;
    }

    if (newPassword.length < 6) {
      customAlert(t("error_input"), t("error_password_short"));
      return;
    }

    if (newPassword !== confirmNewPassword) {
      customAlert(t("error_input"), t("error_password_match"));
      return;
    }

    if (!accessToken) {
      customAlert("Error", "You are not authenticated");
      return;
    }

    setIsUpdatingPassword(true);
    const result = await changeUserPassword(
      accessToken,
      oldPassword,
      newPassword
    );
    setIsUpdatingPassword(false);

    if (result.status === "success") {
      customAlert(t("success"), t("success_password_updated"), async () => {
        await handleLogout();
      });
      setOldPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } else {
      customAlert(t("error_update_password"), result.message || "");
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    storeLogout();
    router.push("/");
  };

  const confirmLogout = () => {
    customAlert(t("action_logout"), t("confirm_logout"), handleLogout);
  };

  const navigateToLogin = () => router.push("/login");

  return {
    user,
    status,
    name,
    setName,
    role: user?.role,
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
    t,
  };
};
