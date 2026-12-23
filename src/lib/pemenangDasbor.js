/**
 * List of Winners dari dashboard IYSA. Edisi 2026 dan seterusnya dipasang
 * panitia di dashboard dan tampil di sini tanpa mengubah kode; edisi sampai
 * 2025 tetap memakai halaman yang sudah ada.
 */
const ALAMAT = "https://api-dashboard.iysa.or.id/api/public/v1/naspo?sections=list_of_winners";
const TAHUN_LAMA = 2025;

/** Melempar bila API gagal, supaya halaman terakhir yang benar tetap dipakai. */
export async function edisiPemenang() {
  const r = await fetch(ALAMAT, { signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw new Error(`List of Winners: HTTP ${r.status}`);
  const seksi = (await r.json()).data?.sections?.find((s) => s.key === "list_of_winners");
  return (seksi?.isi ?? [])
    .filter((e) => Number(e.year) > TAHUN_LAMA)
    .map((e) => ({
      tahun: String(e.year),
      dokumen: (e.documents ?? [])
        .filter((d) => ["winner_list", "sk"].includes(d.type) && d.url)
        .map((d) => ({ id: d.id, judul: d.title, moda: d.mode ?? "", url: d.url })),
    }))
    .filter((e) => e.dokumen.length)
    .sort((a, b) => Number(b.tahun) - Number(a.tahun));
}
