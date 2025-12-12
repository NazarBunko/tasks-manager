'use client';

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import { theme } from "@/styles/theme";

import HomeSvg from "@/assets/footer-icons/home.svg";
import BrowseSvg from "@/assets/footer-icons/browse.svg";
import MyTasksSvg from "@/assets/footer-icons/my-tasks.svg";
import MessagesSvg from "@/assets/footer-icons/messages.svg";
import AccountSvg from "@/assets/footer-icons/account.svg";

export default function FooterDock() {
  const router = useRouter();
  const pathname = usePathname();
  const { t } = useTranslation();

  const items = [
    { id: "home", label: t("tab_home"), icon: HomeSvg, route: "/" },
    { id: "browse", label: t("tab_browse"), icon: BrowseSvg, route: "/browse" },
    { id: "tasks", label: t("tab_mytasks"), icon: MyTasksSvg, route: "/my-tasks" },
    { id: "messages", label: t("tab_messages"), icon: MessagesSvg, route: "/messages" },
    { id: "account", label: t("tab_account"), icon: AccountSvg, route: "/account" },
  ];

  return (
    <div
      className="
        fixed bottom-4 left-1/2 transform -translate-x-1/2
        flex flex-row items-center justify-center
        backdrop-blur-md shadow-xl rounded-2xl px-4 py-2 gap-6
      "
      style={{
        backgroundColor: "rgba(255,255,255,0.85)",
        border: "1px solid rgba(0,0,0,0.1)",
      }}
    >
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.route;

        return (
          <button
            key={item.id}
            onClick={() => router.push(item.route)}
            className={`
              flex flex-col items-center transition-all duration-200 
              ${isActive ? "scale-110" : "opacity-80 hover:opacity-100 hover:scale-105"}
            `}
          >
            <Icon
              width={28}
              height={28}
              fill={isActive ? theme.colors.primary : theme.colors.primary}
            />
            <span
              className="text-[11px] mt-1"
              style={{
                color: isActive ? theme.colors.primary : theme.colors.primary,
                fontWeight: isActive ? 600 : 400,
              }}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
