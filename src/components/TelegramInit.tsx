"use client";

import { backButton, init, isTMA, viewport } from "@telegram-apps/sdk";
import { postEvent } from "@telegram-apps/sdk-react";
import { useEffect } from "react";
import { themeParams } from "@telegram-apps/sdk";

export default function TelegramInit() {
  useEffect(() => {
    if (!isTMA()) {
      console.log("Not running inside Telegram Mini App, skipping backButton");
      return;
    }

    init();
    backButton.mount();
    if (viewport.mount.isAvailable()) {
      viewport.mount(); // монтируем
      viewport.expand(); // разворачиваем до максимума BottomSheet
    }

    if (themeParams.mountSync.isAvailable()) {
      themeParams.mountSync();
    }

    postEvent("web_app_setup_swipe_behavior", {
      allow_vertical_swipe: false,
    });

    postEvent("web_app_set_header_color", { color: "#0e1014" });
    postEvent("web_app_set_background_color", { color: "#0e1014" });
  }, []);

  return null;
}
