"use client";

import { useViewer } from "./auth-provider";
import { NotificationBell } from "./notification-bell";

/** Lonceng juga tersedia untuk akun biasa, bukan hanya dashboard owner/admin. */
export function SiteNotificationBell() {
  const { viewer, ready } = useViewer();
  if (!ready || !viewer) return null;
  return <NotificationBell userId={viewer.id} />;
}
