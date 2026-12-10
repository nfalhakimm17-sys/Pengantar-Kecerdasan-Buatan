from sklearn.datasets import load_digits
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
import matplotlib.pyplot as plt

# 1. Data
digits = load_digits()
X = digits.data / 16.0
y = digits.target

print("Jumlah gambar:", len(X), "| piksel per gambar:", X.shape[1])

# 2. Bagi data
X_latih, X_uji, y_latih, y_uji = train_test_split(
    X, y, test_size=0.2, random_state=42
)

print("Ukuran tabel X_latih :", X_latih.shape)
print("Jumlah isi y_latih   :", y_latih.shape)
print("Variasi angka y_latih:", sorted(set(y_latih)))

# 3. Buat dan latih ANN
model = MLPClassifier(hidden_layer_sizes=(100,), max_iter=1000, random_state=42)
model.fit(X_latih, y_latih)

# 4. Ujian akurasi model
print("Akurasi data latih:", round(model.score(X_latih, y_latih), 3))
print("Akurasi data uji  :", round(model.score(X_uji, y_uji), 3))

# 5. Lihat 20 tebakan model pada gambar yang belum pernah dilihat
tebakan = model.predict(X_uji[:20])
print("tebakan ", tebakan)
print("ujian ", y_uji[:20])

for i in range(20):
    print("data I ", i)
    print("data Y ", y_uji[i])
    status = "benar" if tebakan[i] == y_uji[i] else "SALAH"
    print(f"Gambar {i + 1}: asli {y_uji[i]} | tebakan {tebakan[i]} -> {status}")

fig, axes = plt.subplots(5, 4, figsize=(10, 12))
for ax, gambar, asli, tebak in zip(axes.ravel(), X_uji[:20], y_uji[:20], tebakan):
    ax.imshow(gambar.reshape(8, 8), cmap="gray_r")
    ax.set_title(f"asli {asli} | tebak {tebak}", fontsize=10,
                 color="green" if asli == tebak else "red")
    ax.axis("off")

plt.tight_layout()
plt.savefig("hasil_tebakan_20.png")
print("Gambar disimpan: hasil_tebakan_20.png")
plt.show()