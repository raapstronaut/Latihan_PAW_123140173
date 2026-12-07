from sqlalchemy import select
from sqlalchemy.orm import Session
from app.database import engine
from app.models import Matkul

with Session(engine) as db:
    baru = Matkul(
        kode="IF25-21031",
        nama="Pembelajaran Mesin",
        sks=3
    )
    db.add(baru)

    q = select(Matkul).where(Matkul.sks == 3).order_by(Matkul.nama)

    for m in db.scalars(q):
        print(m.kode, m.nama)

with Session(engine) as db:
    hasil = db.scalar(
        select(Matkul).where(Matkul.kode == "IF25-21031")
    )

    if hasil is None:
        print("Data tidak tersimpan setelah session ditutup.")
    else:
        print("Data tersimpan.")