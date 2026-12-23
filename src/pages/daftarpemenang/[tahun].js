import Head from "next/head";
import Navbar from "@/components/Navbar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/Footer";
import { edisiPemenang } from "@/lib/pemenangDasbor";

const MODA = [
  { kunci: "online", label: "NASPO DARING" },
  { kunci: "offline", label: "NASPO LURING" },
  { kunci: "", label: "NASPO" },
];

export default function PemenangTahun({ tahun, dokumen }) {
  return (
    <>
      <Head>
        <title>{`Daftar Pemenang ${tahun} | NASPO`}</title>
        <meta name="description" content={`Daftar Pemenang ${tahun} NASPO`} />
      </Head>
      <Navbar />
      <Breadcrumb items={[{ label: `Daftar Pemenang ${tahun}` }]} title="Daftar Pemenang" />
      <section className="winner-content">
        <h2 className="winner-subtitle">{`Daftar Pemenang ${tahun}`}</h2>
        <p>Pilih berdasarkan Level Pendidikan di event yang kamu ikuti</p>
        {MODA.map((m) => {
          const isi = dokumen.filter((d) => d.moda === m.kunci);
          return isi.length ? (
            <div key={m.kunci || "semua"} style={{ marginTop: 24 }}>
              <h3 style={{ marginBottom: 12, fontWeight: 600 }}>{m.label}</h3>
              <div className="winner-year-list">
                {isi.map((d) => (
                  <a key={d.id} href={d.url} className="winner-year-btn" target="_blank" rel="noopener noreferrer">
                    {d.judul}
                  </a>
                ))}
              </div>
            </div>
          ) : null;
        })}
      </section>
      <Footer />
    </>
  );
}

export async function getStaticPaths() {
  return { paths: [], fallback: "blocking" };
}

export async function getStaticProps({ params }) {
  const edisi = (await edisiPemenang()).find((e) => e.tahun === params.tahun);
  if (!edisi) return { notFound: true, revalidate: 300 };
  return { props: edisi, revalidate: 300 };
}
