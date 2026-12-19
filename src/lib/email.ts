import "server-only";

import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";

type VillaApprovedEmail = {
  to: string | null;
  ownerName: string | null;
  villaName: string;
  isLive: boolean;
};

/**
 * Kirim email transaksional dari Gmail. Bila rahasia SMTP belum dipasang,
 * pengajuan tetap bisa di-ACC dan notifikasi di aplikasi tetap dibuat oleh DB.
 */
export async function sendVillaApprovedEmail({ to, ownerName, villaName, isLive }: VillaApprovedEmail) {
  const user = process.env.GMAIL_SMTP_USER;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!to || !user || !pass) return { configured: false, sent: false };

  const owner = ownerName?.trim() || "Pemilik villa";
  const status = isLive
    ? "Villa kamu sudah disetujui dan sekarang tampil di InfoVillaBatu."
    : "Villa kamu sudah disetujui. Villa akan tampil setelah langganan aktif.";
  const dashboard = `${siteConfig.url.replace(/\/$/, "")}/owner`;

  try {
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });
    await transport.sendMail({
      from: `InfoVillaBatu <${user}>`,
      to,
      replyTo: user,
      subject: `Villa disetujui · ${villaName}`,
      text: `Halo ${owner},\n\n${status}\n\nVilla: ${villaName}\nKelola villa dan lihat notifikasi di: ${dashboard}\n\nSalam,\nInfoVillaBatu`,
    });
    return { configured: true, sent: true };
  } catch (error) {
    // Jangan gagalkan ACC hanya karena layanan email sedang bermasalah.
    console.error("Gagal mengirim email ACC villa", error);
    return { configured: true, sent: false };
  }
}
