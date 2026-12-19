import { Card } from "@/components/dash-shell";
import { ConfirmButton } from "@/components/confirm-button";
import { SubmitButton } from "@/components/submit-button";
import { PriceInput } from "@/components/price-input";
import { requireAdmin } from "@/lib/auth";
import { deletePackage, savePackage } from "../actions";
import { btn, Flash, input, PageTitle } from "../ui";

export const metadata = { title: "Paket" };

type Pkg = { id: string; name: string; price_monthly: number; max_villas: number; max_photos: number; trial_days: number; display_priority: number; is_active: boolean };

function PackageForm({ p }: { p?: Pkg }) {
  return (
    <div className="flex items-end gap-3">
      <form action={savePackage.bind(null, p?.id ?? null)} className="grid flex-1 items-end gap-3 sm:grid-cols-4 lg:grid-cols-8">
        <label className="text-xs font-semibold sm:col-span-2">Nama<input name="name" defaultValue={p?.name} required className={`${input} mt-1 w-full`} /></label>
        <label className="text-xs font-semibold">Harga/bulan<PriceInput name="price_monthly" defaultValue={p?.price_monthly} required className={`${input} mt-1 w-full`} /></label>
        <label className="text-xs font-semibold">Maks villa<input name="max_villas" type="number" min={1} defaultValue={p?.max_villas ?? 1} required className={`${input} mt-1 w-full`} /></label>
        <label className="text-xs font-semibold">Maks foto<input name="max_photos" type="number" min={1} defaultValue={p?.max_photos ?? 10} required className={`${input} mt-1 w-full`} /></label>
        <label className="text-xs font-semibold">Hari trial<input name="trial_days" type="number" min={0} defaultValue={p?.trial_days ?? 7} required className={`${input} mt-1 w-full`} /></label>
        <label className="text-xs font-semibold">Prioritas tampil<input name="display_priority" type="number" defaultValue={p?.display_priority ?? 0} className={`${input} mt-1 w-full`} /></label>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-1 text-xs font-semibold"><input type="checkbox" name="is_active" defaultChecked={p?.is_active ?? true} className="h-4 w-4 accent-brand-600" /> Aktif</label>
          <SubmitButton className={btn}>{p ? "Simpan" : "Tambah"}</SubmitButton>
        </div>
      </form>
      {p && (
        <form action={deletePackage.bind(null, p.id)}>
          <ConfirmButton message={`Hapus paket ${p.name}? Paket yang masih dipakai hanya akan diarsipkan.`} className="mb-0.5 rounded-full border border-red-200 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-50">Hapus</ConfirmButton>
        </form>
      )}
    </div>
  );
}

export default async function Packages({ searchParams }: PageProps<"/admin/paket">) {
  const { supabase } = await requireAdmin();
  const { pesan } = await searchParams;
  const { data } = await supabase.from("packages").select("*").order("price_monthly");
  return (
    <div className="space-y-5">
      <PageTitle sub="CEO mengatur harga, kuota villa & foto, trial, serta urutan tampil. Kuota diterapkan saat pendaftaran dan unggah foto; paket nonaktif tidak bisa dipilih baru.">Paket langganan</PageTitle>
      <Flash pesan={pesan} />
      {(data ?? []).map((p) => <Card key={p.id}><PackageForm p={p as Pkg} /></Card>)}
      <Card title="Paket baru"><PackageForm /></Card>
    </div>
  );
}
