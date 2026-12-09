"use client";

import { useState } from "react";
import styles from "./form.module.css";

export default function FormMatkul({ apiUrl, onSuccess }) {
  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [sks, setSks] = useState("");
  const [errors, setErrors] = useState({});
  const [pesan, setPesan] = useState("");
  const [mengirim, setMengirim] = useState(false);

  async function tambahMatkul(event) {
    event.preventDefault();
    setErrors({});
    setPesan("");
    setMengirim(true);

    try {
      const res = await fetch(`${apiUrl}/matkul`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Kunci": "rahasia-123140173",
        },
        body: JSON.stringify({
          kode,
          nama,
          sks: sks === "" ? null : Number(sks),
        }),
      });

      const data = await res.json();

      if (res.status === 422) {
        const fieldErrors = {};

        for (const item of data.detail) {
          const field = item.loc[item.loc.length - 1];
          fieldErrors[field] = item.msg;
        }

        setErrors(fieldErrors);
        return;
      }

      if (!res.ok) {
        setPesan(data.detail || "Gagal menambahkan mata kuliah");
        return;
      }

      onSuccess(data);
      setKode("");
      setNama("");
      setSks("");
      setPesan("Mata kuliah berhasil ditambahkan");
    } catch {
      setPesan("Gagal terhubung ke server");
    } finally {
      setMengirim(false);
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={tambahMatkul}
      noValidate
    >
      <h2>Tambah Mata Kuliah</h2>

      <div className={styles.field}>
        <label htmlFor="kode">Kode mata kuliah</label>
        <input
          id="kode"
          value={kode}
          onChange={(e) => setKode(e.target.value)}
          placeholder="IF25-99998"
          aria-invalid={Boolean(errors.kode)}
        />
        {errors.kode && (
          <small role="alert">{errors.kode}</small>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="nama">Nama mata kuliah</label>
        <input
          id="nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          aria-invalid={Boolean(errors.nama)}
        />
        {errors.nama && (
          <small role="alert">{errors.nama}</small>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="sks">SKS</label>
        <input
          id="sks"
          type="number"
          value={sks}
          onChange={(e) => setSks(e.target.value)}
          aria-invalid={Boolean(errors.sks)}
        />
        {errors.sks && (
          <small role="alert">{errors.sks}</small>
        )}
      </div>

      <button type="submit" disabled={mengirim}>
        {mengirim ? "Menyimpan..." : "Tambah Mata Kuliah"}
      </button>

      {pesan && <p role="status">{pesan}</p>}
    </form>
  );
}
