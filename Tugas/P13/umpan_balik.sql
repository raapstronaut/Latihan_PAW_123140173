CREATE TABLE IF NOT EXISTS umpan_balik (
    id SERIAL PRIMARY KEY,
    berguna BOOLEAN NOT NULL,
    kategori VARCHAR(20) NOT NULL
        CHECK (kategori IN ('akademik', 'kegiatan', 'beasiswa', 'lainnya')),
    jumlah_poin INT NOT NULL
        CHECK (jumlah_poin BETWEEN 1 AND 3),
    dibuat TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);
