import numpy as np
import pandas as pd
# 1. Inisialisasi Data Lengkap dengan 8 Elemen
df = pd.DataFrame({
    'Cabang': ['Jakarta', 'Jakarta', 'Jakarta', 'Surabaya', 'Surabaya', 'Bandung', 'Medan', ' '],
    'Kategori': ['Elektronik', 'Elektronik', 'Pakaian', 'Elektronik', 'Pakaian', 'Pakaian', 'Elektronik', 'Pakaian'],
    'Penjualan': [1200, 800, 300, 1500, 400, 600, 900, 250]
})
print("Data Awal:")
print(df)
print("=======================================")
# 2. Proses Cleansing & Mengubah Cabang Kosong menjadi 'Lainnya'
df = df.replace(r'^\s*$', np.nan, regex=True)
df['Cabang'] = df['Cabang'].fillna('Lainnya')
print("Data Setelah Cleansing:")
print(df)
print("=======================================")
# 3. Groupby Berdasarkan Cabang dan Kategori
ringkasan_multilevel = df.groupby(['Cabang', 'Kategori']).agg(
    total_omset=('Penjualan', 'sum'),
    rata_rata=('Penjualan', 'mean')
).reset_index()
print("Ringkasan Akhir per Cabang & Kategori:")
print(ringkasan_multilevel)