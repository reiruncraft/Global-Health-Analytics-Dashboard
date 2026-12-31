# Global Health Analytics

Dashboard interaktif statistik kesehatan global tahun 2000–2024, dibuat untuk mata kuliah **Data Warehouse** oleh **Kelompok 8**, kelas 2 TI E, Teknik Informatika.

## Tim Penyusun

| Nama | NIM |
|---|---|
| Surya Mulyana | 2555301191 |
| Harun Al Rasyid | 2555301083 |

**Dosen Pengampu:** Mutia Sari Zulvi, S.S.T., M.M.S.I.  
**Asisten Instruktur Laboran:** Asmawati, S.Tr.Kom.

## Fitur

- Visualisasi Tableau yang tertanam langsung di halaman web
- Filter negara, kategori penyakit, wilayah, gender, dan rentang tahun
- Ringkasan dataset dan panduan analisis
- Mode terang dan gelap
- Tampilan responsif untuk desktop dan ponsel

## Dataset

[Global Health Statistics (Kaggle)](https://www.kaggle.com/datasets/malaiarasugraj/global-health-statistics)

| Keterangan | Nilai |
|---|---|
| Jumlah baris | 1.000.000 |
| Jumlah kolom | 22 |
| Cakupan | 20 negara, 20 penyakit |
| Periode | 2000–2024 |

## Teknologi

- HTML, CSS, dan JavaScript
- Tableau Public dengan Tableau Embedding API v3
- Font Public Sans (Google Fonts)

## Cara Menjalankan

1. Unduh atau clone proyek ini.
2. Buka `dashboard-global-health.html` di browser. Jika dashboard Tableau tidak muncul, jalankan lewat server lokal:

   ```bash
   python -m http.server 8000
   ```

   Lalu buka `http://localhost:8000/dashboard-global-health.html`.
3. Pastikan perangkat terhubung ke internet.

## Tautan

[Lihat dashboard di Tableau Public](https://public.tableau.com/app/profile/surya.mulyana/viz/Surya-Harun_K12_VisualisasiUAS/Dashboard)
