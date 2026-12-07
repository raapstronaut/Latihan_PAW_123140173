from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="API KRS")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA: list[dict] = [
    {"kode": "IF25-22014", "nama": "Pengembangan Aplikasi Web", "sks": 3},
    {"kode": "IF25-22017", "nama": "Pengembangan Aplikasi Mobile", "sks": 3},
    {"kode": "IF25-21012", "nama": "Basis Data", "sks": 3},
    {"kode": "IF25-21099", "nama": "Kerja Praktik", "sks": 2},
]

NEXT_ID = len(DATA) + 1

@app.get("/")
def beranda():
    return {"pesan": "API KRS berjalan"}

@app.get("/matkul")
def daftar(sks: int | None = None, batas: int = 8):
    hasil = [m for m in DATA if sks is None or m["sks"] == sks]
    return hasil[:batas]

@app.get("/matkul/{kode}")
def detail(kode: str):
    for m in DATA:
        if m["kode"] == kode:
            return m
    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")

@app.get("/halo/{nama}")
def halo(nama: str):
    return {"pesan": f"Halo, {nama}!"}

class MatkulIn(BaseModel):
    kode: str = Field(pattern=r"^IF\d{2}-\d{5}$")
    nama: str = Field(min_length=3)
    sks: int = Field(ge=1, le=6)


class MatkulOut(MatkulIn):
    id: int


@app.post("/matkul", response_model=MatkulOut, status_code=201)
def tambah(m: MatkulIn):
    global NEXT_ID

    if any(item["kode"] == m.kode for item in DATA):
        raise HTTPException(status_code=409, detail="Kode mata kuliah sudah ada")

    baru = {"id": NEXT_ID, **m.model_dump()}
    NEXT_ID += 1
    DATA.append(baru)
    return baru

@app.put("/matkul/{kode}")
def ubah(kode: str, m: MatkulIn):
    for index, item in enumerate(DATA):
        if item["kode"] == kode:
            if any(data["kode"] == m.kode for i, data in enumerate(DATA) if i != index):
                raise HTTPException(status_code=409, detail="Kode mata kuliah sudah ada")

            DATA[index] = {**item, **m.model_dump()}
            return DATA[index]

    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")

@app.delete("/matkul/{kode}", status_code=204)
def hapus(kode: str):
    for index, item in enumerate(DATA):
        if item["kode"] == kode:
            DATA.pop(index)
            return

    raise HTTPException(status_code=404, detail="Mata kuliah tidak ditemukan")
