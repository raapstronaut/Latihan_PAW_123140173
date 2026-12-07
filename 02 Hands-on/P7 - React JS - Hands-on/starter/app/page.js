"use client";

import { useEffect, useState } from "react";
import KartuMatkul from "../components/KartuMatkul";
import FormMatkul from "../components/FormMatkul";

const API_URL = "http://localhost:8000";
const BATAS_SKS = 27;

export default function Beranda() {
  const [matkul, setMatkul] = useState([]);
  const [diambil, setDiambil] = useState([]);
  const [memuat, setMemuat] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function muatMatkul() {
      try {
        const res = await fetch(`${API_URL}/matkul`);

        if (!res.ok) {
          throw new Error("Gagal mengambil data mata kuliah");
        }

        const data = await res.json();
        setMatkul(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setMemuat(false);
      }
    }

    muatMatkul();
  }, []);

  const totalSks = matkul
    .filter((m) => diambil.includes(m.kode))
    .reduce((total, m) => total + m.sks, 0);

  function ambilMatkul(m) {
    if (diambil.includes(m.kode)) {
      setDiambil((prev) =>
        prev.filter((kode) => kode !== m.kode)
      );
    } else if (totalSks + m.sks <= BATAS_SKS) {
      setDiambil((prev) => [...prev, m.kode]);
    }
  }

  return (
    <main>
      <h1>Mata kuliah</h1>
      <FormMatkul
        apiUrl={API_URL}
        onSuccess={(data) => {
          setMatkul((prev) => [...prev, data]);
        }}
      />

      <p>Total SKS: {totalSks}/{BATAS_SKS}</p>

      {memuat && <p>Memuat data...</p>}
      {error && <p role="alert">{error}</p>}

      {matkul.map((m) => (
        <KartuMatkul
          key={m.kode}
          kode={m.kode}
          nama={m.nama}
          sks={m.sks}
          diambil={diambil.includes(m.kode)}
          onAmbil={() => ambilMatkul(m)}
          disabled={
            !diambil.includes(m.kode) &&
            totalSks + m.sks > BATAS_SKS
          }
        />
      ))}
    </main>
  );
}
