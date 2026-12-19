import Link from "next/link";
import { Bell, CheckCheck, ChevronRight } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { markAllNotificationsRead, markNotificationRead } from "./actions";

export const metadata = { title: "Notifikasi", robots: { index: false } };

type NotificationItem = {
  id: string;
  title: string;
  body: string | null;
  link: string | null;
  read_at: string | null;
  created_at: string;
};

function dateLabel(value: string) {
  return new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Jakarta" }).format(new Date(value));
}

/** Riwayat lengkap notifikasi untuk akun biasa maupun owner villa. */
export default async function NotificationsPage() {
  const { supabase } = await requireUser("/notifikasi");
  const { data } = await supabase
    .from("notifications")
    .select("id, title, body, link, read_at, created_at")
    .order("created_at", { ascending: false })
    .limit(100);
  const items = (data ?? []) as NotificationItem[];
  const unread = items.filter((item) => !item.read_at).length;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight sm:text-3xl"><Bell className="h-7 w-7 text-brand-600" /> Notifikasi</h1>
          <p className="mt-1 text-sm text-muted">Info akun, pengajuan villa, dan aktivitas pentingmu.</p>
        </div>
        {unread > 0 && (
          <form action={markAllNotificationsRead}>
            <button className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold hover:bg-surface"><CheckCheck className="h-4 w-4" /> Tandai semua dibaca</button>
          </form>
        )}
      </div>

      <div className="overflow-hidden rounded-3xl border border-line bg-white">
        {items.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted">Belum ada notifikasi.</p>
        ) : (
          <ul className="divide-y divide-line">
            {items.map((item) => (
              <li key={item.id} className={!item.read_at ? "bg-brand-50/60" : ""}>
                <div className="flex items-start gap-3 px-5 py-4 sm:px-6">
                  <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${item.read_at ? "bg-line" : "bg-brand-600"}`} aria-label={item.read_at ? "Sudah dibaca" : "Belum dibaca"} />
                  <div className="min-w-0 flex-1">
                    <p className="font-bold">{item.title}</p>
                    {item.body && <p className="mt-1 text-sm text-muted">{item.body}</p>}
                    <p className="mt-2 text-xs text-muted">{dateLabel(item.created_at)}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {!item.read_at && <form action={markNotificationRead.bind(null, item.id)}><button className="text-xs font-semibold text-brand-700 underline">Sudah dibaca</button></form>}
                    {item.link && <Link href={item.link} className="grid h-9 w-9 place-items-center rounded-full border border-line hover:bg-surface" aria-label="Buka notifikasi"><ChevronRight className="h-4 w-4" /></Link>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
