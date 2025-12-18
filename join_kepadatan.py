import geopandas as gpd
import pandas as pd
import re

print("📖 Baca GeoJSON desa...")
desa = gpd.read_file("jepara_desa.geojson")
print(f"✅ Total desa di GeoJSON: {len(desa)}")
print(f"✅ Total kecamatan: {desa['sub_district'].nunique()}")

print("\n📊 Baca CSV penduduk...")
df = pd.read_csv("penduduk_jepara.csv")

# Filter HANYA baris yang SEMUA field-nya punya data numerik valid
print("🔍 Filter data populasi dengan SEMUA field valid...")
mask = []
for idx, row in df.iterrows():
    village = str(row['village'])
    laki = str(row['laki'])
    perempuan = str(row['perempuan'])
    total = str(row['total'])
    
    # Check if ALL fields have numeric data with dot separator
    is_valid = (re.match(r'^\d{3}\s+[A-Z]', village) is not None and 
                re.search(r'\d{1,2}\.\d{3}', laki) is not None and 
                re.search(r'\d{1,2}\.\d{3}', perempuan) is not None and 
                re.search(r'\d{1,2}\.\d{3}', total) is not None)
    mask.append(is_valid)

penduduk = df[mask].copy()
print(f"✅ Found {len(penduduk)} rows with COMPLETE population data")

# Clean data
print("🧹 Bersihkan data...")
penduduk['village_clean'] = penduduk['village'].str.replace(r'^\d{3}\s+', '', regex=True).str.strip().str.upper()
penduduk['sub_district_clean'] = penduduk['sub_district'].str.strip().str.upper()

# Convert numbers (format: 6.151 means 6151)
def clean_number(val):
    val_str = str(val).replace('"', '').replace('i\r', '').replace('\r', '').replace('b\r', '').replace('a', '').replace('s', '').strip()
    # Remove dots (thousand separator)
    val_str = val_str.replace('.', '')
    try:
        return int(val_str)
    except:
        return 0

penduduk['laki'] = penduduk['laki'].apply(clean_number)
penduduk['perempuan'] = penduduk['perempuan'].apply(clean_number)
penduduk['total'] = penduduk['total'].apply(clean_number)

# Filter out invalid conversions (0 or negative)
penduduk = penduduk[(penduduk['laki'] > 0) & (penduduk['perempuan'] > 0) & (penduduk['total'] > 0)].copy()
print(f"✅ After removing invalid conversions: {len(penduduk)} rows")

# PENTING: Ambil hanya 1 data per desa (yang paling besar/lengkap)
print("🎯 Deduplikasi data - ambil 1 data per desa...")

# Filter out outliers (populasi > 100,000 per desa tidak masuk akal untuk Jepara)
penduduk = penduduk[penduduk['total'] < 100000].copy()
print(f"✅ After removing outliers: {len(penduduk)} rows")

# Remove duplicate village names - ambil yang total paling besar
penduduk = penduduk.sort_values('total', ascending=False).groupby(['village_clean', 'sub_district_clean']).first().reset_index()
print(f"✅ Unique villages after dedup: {len(penduduk)}")

print(f"\n📋 Sample data:")
print(penduduk[['village_clean', 'laki', 'perempuan', 'total', 'sub_district_clean']].head(15))

# Normalisasi nama desa & kecamatan
desa["village_key"] = desa["village"].str.upper().str.strip()
desa["sub_key"] = desa["sub_district"].str.upper().str.strip()

penduduk["village_key"] = penduduk["village_clean"]
penduduk["sub_key"] = penduduk["sub_district_clean"]

print("\n🔗 Join data...")
gdf = desa.merge(
    penduduk[['village_key', 'sub_key', 'laki', 'perempuan', 'total']],
    on=["village_key", "sub_key"],
    how="left"
)

matched = gdf['total'].notna().sum()
print(f"✅ Matched: {matched}/{len(gdf)} desa")

# Show unmatched villages for debugging
unmatched = gdf[gdf['total'].isna()][['village', 'sub_district']]
if len(unmatched) > 0:
    print(f"\n⚠️  {len(unmatched)} desa tidak ada data populasi:")
    print(unmatched.head(15))

print("\n📐 Hitung luas wilayah...")
# proyeksi ke meter biar luas akurat
gdf = gdf.to_crs(epsg=32749)  # UTM Jawa Tengah
gdf["luas_km2"] = gdf.geometry.area / 1_000_000

print("📈 Hitung kepadatan...")
gdf["kepadatan"] = gdf["total"] / gdf["luas_km2"]

# balik ke WGS84 (web map)
gdf = gdf.to_crs(epsg=4326)

print("\n💾 Simpan GeoJSON final...")
gdf.to_file("jepara_desa_kepadatan.geojson", driver="GeoJSON")

print("\n🔥 SELESAI! jepara_desa_kepadatan.geojson SIAP DIPAKAI")
print(f"✅ Total desa di GeoJSON: {len(gdf)}")
print(f"✅ Desa dengan data populasi: {matched}")
print(f"✅ Total kecamatan: {gdf['sub_district'].nunique()}")
print(f"✅ Total populasi: {int(gdf['total'].sum()):,}")
print(f"✅ Rata-rata kepadatan: {gdf['kepadatan'].mean():.2f} jiwa/km²")
print(f"\n✅ Min populasi per desa: {int(gdf['total'].min()):,}")
print(f"✅ Max populasi per desa: {int(gdf['total'].max()):,}")
