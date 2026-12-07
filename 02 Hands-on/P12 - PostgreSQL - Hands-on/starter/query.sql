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
