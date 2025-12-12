"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { useUnreadMessages } from "@/hooks/useUnreadMessages";

export default function BottomNavigation() {
  const { t } = useTranslation();
  const { unreadCount } = useUnreadMessages();

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-[95%] sm:w-auto">
      <div className="flex items-center justify-center bg-white shadow-xl rounded-2xl px-2 py-3 border border-gray-200 backdrop-blur-md">

        <Link href="/" className="flex flex-col items-center justify-center w-20 group">
          <Image src="/footer-icons/home.svg" alt="Home" width={24} height={24} />
          <span className="text-[10px] mt-1 text-[#012333] font-medium text-center leading-tight truncate w-full px-1">
            {t("tab_home") || "Home"}
          </span>
        </Link>

        <Link href="/browse" className="flex flex-col items-center justify-center w-20 group">
          <Image src="/footer-icons/browse.svg" alt="Browse" width={24} height={24} />
          <span className="text-[10px] mt-1 text-[#012333] font-medium text-center leading-tight truncate w-full px-1">
            {t("tab_browse") || "Browse"}
          </span>
        </Link>

        <Link href="/my-tasks" className="flex flex-col items-center justify-center w-20 group">
          <Image src="/footer-icons/my-tasks.svg" alt="My Tasks" width={24} height={24} />
          <span className="text-[10px] mt-1 text-[#012333] font-medium text-center leading-tight truncate w-full px-1">
            {t("tab_mytasks") || "My Tasks"}
          </span>
        </Link>

        <Link href="/messages" className="flex flex-col items-center justify-center w-20 group relative">
          <div className="relative">
            <Image src="/footer-icons/messages.svg" alt="Messages" width={24} height={24} />
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1 border-2 border-white transform transition-transform duration-200 scale-100">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1 text-[#012333] font-medium text-center leading-tight truncate w-full px-1">
            {t("tab_messages") || "Messages"}
          </span>
        </Link>

        <Link href="/account" className="flex flex-col items-center justify-center w-20 group">
          <Image src="/footer-icons/account.svg" alt="Account" width={24} height={24} />
          <span className="text-[10px] mt-1 text-[#012333] font-medium text-center leading-tight truncate w-full px-1">
            {t("tab_account") || "Account"}
          </span>
        </Link>

      </div>
    </div>
  );
}