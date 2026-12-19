"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";

export async function markNotificationRead(id: string) {
  const { supabase, user } = await requireUser("/notifikasi");
  await supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("id", id).eq("user_id", user.id).is("read_at", null);
  revalidatePath("/notifikasi");
  revalidatePath("/", "layout");
}

export async function markAllNotificationsRead() {
  const { supabase, user } = await requireUser("/notifikasi");
  await supabase.from("notifications").update({ read_at: new Date().toISOString() }).eq("user_id", user.id).is("read_at", null);
  revalidatePath("/notifikasi");
  revalidatePath("/", "layout");
}
