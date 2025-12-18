import geopandas as gpd
import pandas as pd
import random

print("📖 Baca GeoJSON desa...")
desa = gpd.read_file("jepara_desa.geojson")

print("📐 Hitung luas wilayah...")
# proyeksi ke meter biar luas akurat
desa = desa.to_crs(epsg=32749)  # UTM Jawa Tengah
desa["luas_km2"] = desa.geometry.area / 1_000_000

print("📊 Generate data populasi dummy...")
# Generate data dummy untuk testing
random.seed(42)
for idx, row in desa.iterrows():
    # Generate populasi random berdasarkan luas wilayah
    base_pop = int(desa.loc[idx, "luas_km2"] * random.randint(200, 800))
    desa.loc[idx, "laki"] = int(base_pop * 0.51)
    desa.loc[idx, "perempuan"] = int(base_pop * 0.49)
    desa.loc[idx, "total"] = desa.loc[idx, "laki"] + desa.loc[idx, "perempuan"]

print("📈 Hitung kepadatan...")
desa["kepadatan"] = desa["total"] / desa["luas_km2"]

# balik ke WGS84 (web map)
desa = desa.to_crs(epsg=4326)

print("💾 Simpan GeoJSON final...")
desa.to_file("jepara_desa_kepadatan.geojson", driver="GeoJSON")

print("🔥 SELESAI! jepara_desa_kepadatan.geojson SIAP DIPAKAI")
print(f"✅ Total desa: {len(desa)}")
print(f"✅ Total populasi: {int(desa['total'].sum()):,}")
print(f"✅ Rata-rata kepadatan: {desa['kepadatan'].mean():.2f} jiwa/km²")
