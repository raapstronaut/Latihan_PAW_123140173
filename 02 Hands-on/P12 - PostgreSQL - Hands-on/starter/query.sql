
INSERT INTO mahasiswa (nim, nama)
VALUES ('123140173', 'Muhamad Rafi Ilham');

INSERT INTO krs (mahasiswa_id, matkul_id, semester)
SELECT m.id, k.id, 3
FROM mahasiswa m
CROSS JOIN matkul k
WHERE m.nim = '123140173'
AND k.kode IN (
    'IF25-22014',
    'IF25-22017',
    'IF25-21012'
);

SELECT kode, nama, sks
FROM matkul
WHERE sks = 3
ORDER BY nama;

SELECT kode, nama, sks
FROM matkul
WHERE kode = 'IF25-21099';

UPDATE matkul
SET sks = 3
WHERE kode = 'IF25-21099';

SELECT kode, nama, sks
FROM matkul
WHERE kode = 'IF25-21099';

SELECT m.nim, m.nama AS nama_mahasiswa,
       mk.kode, mk.nama AS nama_matkul,
       mk.sks, k.semester
FROM krs k
JOIN mahasiswa m ON k.mahasiswa_id = m.id
JOIN matkul mk ON k.matkul_id = mk.id
WHERE k.semester = 3
ORDER BY m.nama, mk.nama;

SELECT m.nim, m.nama, SUM(mk.sks) AS total_sks
FROM krs k
JOIN mahasiswa m ON k.mahasiswa_id = m.id
JOIN matkul mk ON k.matkul_id = mk.id
GROUP BY m.nim, m.nama
HAVING SUM(mk.sks) > 13
ORDER BY m.nama;
