import styles from "./kartu.module.css";

export default function KartuMatkul({
  kode,
  nama,
  sks,
  diambil,
  onAmbil,
  disabled,
}) {
  return (
    <article className={styles.kartu}>
      <h3>{nama}</h3>
      <p>Kode: {kode}</p>
      <p>SKS: {sks}</p>

      <button onClick={onAmbil} disabled={disabled}>
        {diambil ? "Batalkan" : "Ambil"}
      </button>
    </article>
  );
}
