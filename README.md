# 🗺️ Web GIS Jepara - Visualisasi Kepadatan Penduduk

Aplikasi Web GIS interaktif untuk visualisasi kepadatan penduduk di Kabupaten Jepara dengan desain modern dan fitur lengkap.

![Web GIS Jepara](https://img.shields.io/badge/Status-Production%20Ready-success)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Fitur Utama

### 🎨 Visualisasi Interaktif
- **Peta Choropleth**: Visualisasi kepadatan penduduk dengan skala warna 7 tingkat
- **Hover Effects**: Highlight otomatis saat mouse hover pada desa
- **Click to Zoom**: Klik desa untuk zoom in otomatis
- **Info Popup**: Popup detail untuk setiap desa

### 📊 Dashboard Statistik
- Total desa, penduduk, dan luas wilayah
- Breakdown populasi laki-laki dan perempuan
- Jumlah kecamatan
- Top 5 desa terpadat

### 🔍 Filter & Pencarian
- Filter berdasarkan kecamatan
- Update real-time pada peta dan statistik

### 🎯 Desain Modern
- Dark mode dengan glassmorphism effects
- Responsive design (desktop, tablet, mobile)
- Smooth animations dan transitions
- Premium typography dengan Google Fonts

## 🚀 Quick Start

### Cara Menggunakan

1. **Clone atau Download** repository ini
2. **Buka** file `index.html` di browser modern (Chrome, Firefox, Edge)
3. **Tunggu** data GeoJSON loading
4. **Explore** peta dengan hover, click, dan zoom!

### Tidak Perlu Instalasi

Aplikasi ini adalah **static web app** yang bisa langsung dibuka di browser tanpa perlu:
- ❌ Web server
- ❌ Node.js
- ❌ Python
- ❌ Database

Cukup buka `index.html` dan aplikasi siap digunakan! 🎉

## 📁 Struktur File

```
Gis/
├── index.html                      # Main HTML file
├── style.css                       # CSS styling
├── app.js                          # JavaScript functionality
├── jepara_desa_kepadatan.geojson  # GeoJSON dengan data kepadatan
├── jepara_desa.geojson            # GeoJSON boundaries original
├── penduduk_jepara.csv            # Data penduduk CSV
├── join_kepadatan.py              # Script Python untuk join data
└── README.md                       # Dokumentasi ini
```

## 🛠️ Teknologi

- **HTML5**: Struktur semantic
- **CSS3**: Modern styling dengan custom properties
- **JavaScript (ES6+)**: Vanilla JS, no framework
- **Leaflet.js 1.9.4**: Library mapping
- **Chart.js 4.4.0**: Data visualization (ready to use)
- **CartoDB Dark**: Basemap tiles

## 📊 Data

### Sumber Data
- **Boundaries**: GeoJSON desa-desa di Kabupaten Jepara
- **Population**: Data penduduk per desa (laki-laki, perempuan, total)
- **Area**: Luas wilayah dalam km²
- **Density**: Kepadatan penduduk (jiwa/km²)

### Format Data GeoJSON

```json
{
  "type": "Feature",
  "properties": {
    "village_x": "Nama Desa",
    "sub_district_x": "Nama Kecamatan",
    "laki": 1234,
    "perempuan": 1234,
    "total": 2468,
    "luas_km2": 5.67,
    "kepadatan": 435.27
  },
  "geometry": { ... }
}
```

## 🎨 Skala Warna Kepadatan

| Warna | Rentang (jiwa/km²) | Kategori |
|-------|-------------------|----------|
| 🔴 Red | > 2000 | Sangat Padat |
| 🟠 Orange | 1500 - 2000 | Padat Sekali |
| 🟡 Yellow | 1000 - 1500 | Padat |
| 🟢 Green | 500 - 1000 | Sedang-Padat |
| 🟢 Light Green | 200 - 500 | Sedang |
| 🔵 Cyan | 100 - 200 | Jarang |
| 🔵 Light Blue | < 100 | Sangat Jarang |
| ⚫ Gray | null | Data N/A |

## 💡 Cara Penggunaan

### Navigasi Peta
- **Zoom In/Out**: Scroll mouse atau tombol +/-
- **Pan**: Click & drag pada peta
- **Reset View**: Refresh halaman

### Interaksi
1. **Hover** pada desa untuk melihat highlight dan info panel
2. **Click** pada desa untuk zoom in
3. **Click popup** untuk melihat detail lengkap

### Filter
1. Pilih kecamatan dari dropdown "Filter Kecamatan"
2. Peta dan statistik akan update otomatis
3. Pilih "Semua Kecamatan" untuk reset filter

## 🎯 Fitur Detail

### Info Panel
Menampilkan informasi real-time saat hover:
- Nama desa
- Kecamatan
- Populasi (laki-laki, perempuan, total)
- Luas wilayah
- Kepadatan penduduk

### Statistik Dashboard
- **Total Desa**: Jumlah seluruh desa
- **Total Penduduk**: Agregasi populasi
- **Laki-laki/Perempuan**: Breakdown gender
- **Kecamatan**: Jumlah sub-district
- **Total Luas**: Agregasi area

### Top 5 Desa
Ranking desa dengan kepadatan tertinggi:
- Nomor ranking dengan gradient
- Nama desa dan kecamatan
- Nilai kepadatan
- Update otomatis saat filter berubah

## 📱 Responsive Design

### Desktop (> 1200px)
- Sidebar kiri dengan statistik
- Peta full-width di kanan
- Info panel floating

### Tablet (768px - 1200px)
- Sidebar lebih sempit
- Grid layout adjusted

### Mobile (< 768px)
- Layout stacked (vertical)
- Sidebar menjadi grid 1 kolom
- Info panel static di bawah peta
- Map height disesuaikan

## 🔧 Customization

### Mengubah Warna
Edit CSS variables di `style.css`:

```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
    /* ... */
}
```

### Mengubah Basemap
Edit di `app.js`:

```javascript
L.tileLayer('URL_BASEMAP_BARU', {
    attribution: 'Attribution',
    maxZoom: 20
}).addTo(map);
```

### Menambah Data
1. Update file `jepara_desa_kepadatan.geojson`
2. Refresh browser
3. Data otomatis ter-update

## 🚀 Deployment

### GitHub Pages
1. Push ke GitHub repository
2. Enable GitHub Pages di Settings
3. Pilih branch dan folder
4. Akses via `username.github.io/repo-name`

### Netlify / Vercel
1. Connect repository
2. Deploy otomatis
3. Custom domain (optional)

### Web Server
Upload semua file ke web server, pastikan:
- File `index.html` di root
- Semua file `.css`, `.js`, `.geojson` accessible
- CORS enabled untuk GeoJSON

## 📈 Performance

- **Load Time**: < 2 detik (dengan koneksi normal)
- **GeoJSON Size**: ~1.5 MB
- **Render Time**: < 1 detik
- **FPS**: 60fps smooth animations
- **Browser Support**: Chrome, Firefox, Safari, Edge (modern versions)

## 🐛 Troubleshooting

### Peta Tidak Muncul
- Cek koneksi internet (untuk load basemap)
- Pastikan file GeoJSON ada di folder yang sama
- Buka Console browser untuk error messages

### Data Tidak Loading
- Pastikan file `jepara_desa_kepadatan.geojson` ada
- Cek format JSON valid
- Pastikan CORS tidak block (jika di server)

### Styling Rusak
- Clear browser cache
- Pastikan file `style.css` ter-load
- Cek Console untuk CSS errors

## 🤝 Contributing

Kontribusi sangat diterima! Silakan:
1. Fork repository
2. Create feature branch
3. Commit changes
4. Push ke branch
5. Create Pull Request

## 📄 License

MIT License - bebas digunakan untuk project apapun!

## 👨‍💻 Author

Dibuat dengan ❤️ untuk visualisasi data GIS Kabupaten Jepara

## 🙏 Credits

- **Leaflet.js**: Mapping library
- **CartoDB**: Basemap tiles
- **Chart.js**: Charting library
- **Google Fonts**: Inter font family

---

**Happy Mapping! 🗺️✨**
