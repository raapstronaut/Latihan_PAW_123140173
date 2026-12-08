"use client";

import { useState, useRef } from "react";

// TODO 3: textarea, tombol Ringkas (mati saat memuat), teks status dengan perkiraan waktu,
//         tombol Batalkan (AbortController), hasil berlabel "Dibuat AI" yang bisa diedit, pesan galat untuk 502
export default function Ringkas() {
  const [teks, setTeks] = useState("");
  const [memuat, setMemuat] = useState(false);
  const [hasil, setHasil] = useState(null);
  const [galat, setGalat] = useState("");
  const controller = useRef(null);

  async function ringkas() {
    const abortController = new AbortController();
    controller.current = abortController;

    setMemuat(true);
    setGalat("");
    setHasil(null);

    try {
      const respons = await fetch("http://127.0.0.1:8000/ringkas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teks }),
        signal: abortController.signal,
      });

      if (respons.status === 422) {
        throw new Error("Teks harus memiliki 50 sampai 4300 karakter.");
      }

      if (respons.status === 502) {
        throw new Error("Jawaban AI tidak sesuai format. Silakan coba lagi.");
      }

      if (respons.status === 503) {
        throw new Error("Layanan AI tidak tersedia.");
      }

      if (!respons.ok) {
        throw new Error("Terjadi kesalahan saat meringkas teks.");
      }

      setHasil(await respons.json());
    } catch (error) {
      if (error.name === "AbortError") {
        setGalat("Permintaan dibatalkan.");
      } else if (error instanceof TypeError) {
        setGalat("Tidak dapat terhubung ke server.");
      } else {
        setGalat(error.message);
      }
    } finally {
      setMemuat(false);
      controller.current = null;
    }
  }

  function ubahPoin(index, nilai) {
    setHasil((sebelumnya) => ({
      ...sebelumnya,
      poin: sebelumnya.poin.map((poin, i) =>
        i === index ? nilai : poin
      ),
    }));
  }

  return (
    <main>
      <h1>Ringkas pengumuman</h1>

      <label htmlFor="teks">Teks pengumuman</label>
      <br />

      <textarea
        id="teks"
        rows={8}
        cols={60}
        value={teks}
        maxLength={4300}
        onChange={(e) => setTeks(e.target.value)}
      />

      <p>{teks.length}/4300 karakter (minimal 50)</p>

      <button onClick={ringkas} disabled={memuat}>
        {memuat ? "Memuat..." : "Ringkas"}
      </button>

      {memuat && (
        <>
          <button onClick={() => controller.current?.abort()}>
            Batalkan
          </button>

          <p role="status">
            AI sedang memproses teks. Permintaan dapat berlangsung
            sekitar 60 detik atau lebih, tergantung kecepatan model.
          </p>
        </>
      )}

      {galat && <p role="alert">{galat}</p>}

      {hasil && (
        <section>
          <h2>Hasil ringkasan</h2>
          <p><strong>Dibuat AI, periksa dulu.</strong></p>

          {hasil.poin.map((poin, index) => (
            <div key={index}>
              <label htmlFor={`poin-${index}`}>
                Poin {index + 1}
              </label>
              <br />
              <textarea
                id={`poin-${index}`}
                rows={3}
                cols={60}
                value={poin}
                onChange={(e) => ubahPoin(index, e.target.value)}
              />
            </div>
          ))}

          <label htmlFor="kategori">Kategori: </label>
          <select
            id="kategori"
            value={hasil.kategori}
            onChange={(e) =>
              setHasil({ ...hasil, kategori: e.target.value })
            }
          >
            <option value="akademik">Akademik</option>
            <option value="kegiatan">Kegiatan</option>
            <option value="beasiswa">Beasiswa</option>
            <option value="lainnya">Lainnya</option>
          </select>
        </section>
      )}
    </main>
  );
}
