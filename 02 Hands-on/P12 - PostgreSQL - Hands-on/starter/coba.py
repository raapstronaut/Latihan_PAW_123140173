from sqlalchemy import select
from sqlalchemy.orm import Session
from app.database import engine
from app.models import Matkul

with Session(engine) as db:
    kode = "IF25-21030"
    baru = db.scalar(select(Matkul).where(Matkul.kode == kode))

    if baru is None:
        baru = Matkul(kode=kode, nama="Kecerdasan Buatan", sks=3)
        db.add(baru)
        db.commit()
        db.refresh(baru)
        print("Data berhasil ditambahkan.")
    else:
        print("Data sudah tersedia.")

    q = select(Matkul).where(Matkul.sks == 3).order_by(Matkul.nama)

    for m in db.scalars(q):
        print(m.kode, m.nama)
        