// ===== Global Variables =====
let map;
let geojsonLayer;
let allData = null;
let currentFilter = 'all';

// ===== Initialize Map =====
function initMap() {
    // Create map centered on Jepara
    map = L.map('map', {
        zoomControl: true,
        attributionControl: true
    }).setView([-6.59, 110.67], 11);

    // Add tile layer with light theme
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
    }).addTo(map);

    // Load GeoJSON data
    loadGeoJSON();
}

// ===== Load GeoJSON Data =====
async function loadGeoJSON() {
    try {
        const response = await fetch('jepara_desa_kepadatan.geojson');
        const data = await response.json();
        allData = data;

        // Process and display data
        processData(data);
        createLegend();
        displayStatistics(data);
        populateDistrictFilter(data);
        displayTopVillages(data);

        // Add GeoJSON layer to map
        addGeoJSONLayer(data);

    } catch (error) {
        console.error('Error loading GeoJSON:', error);
        alert('Gagal memuat data. Pastikan file jepara_desa_kepadatan.geojson ada di folder yang sama.');
    }
}

// ===== Process Data =====
function processData(data) {
    // Calculate density for features with null values
    data.features.forEach(feature => {
        const props = feature.properties;
        if (props.total && props.luas_km2 && !props.kepadatan) {
            props.kepadatan = (props.total / props.luas_km2).toFixed(2);
        }
    });
}

// ===== Get Color for Choropleth =====
function getColor(density) {
    if (!density || density === null || density === 0) return '#e2e8f0'; // Light gray for null/zero values

    return density > 2000 ? '#dc2626' :
        density > 1500 ? '#ea580c' :
            density > 1000 ? '#f59e0b' :
                density > 500 ? '#84cc16' :
                    density > 200 ? '#22c55e' :
                        density > 100 ? '#14b8a6' :
                            '#06b6d4';
}

// ===== Style Function =====
function style(feature) {
    const density = feature.properties.kepadatan;
    return {
        fillColor: getColor(density),
        weight: 1,
        opacity: 1,
        color: '#64748b',
        dashArray: '0',
        fillOpacity: 0.7
    };
}

// ===== Highlight Feature =====
function highlightFeature(e) {
    const layer = e.target;

    layer.setStyle({
        weight: 3,
        color: '#1e293b',
        dashArray: '',
        fillOpacity: 0.9
    });

    layer.bringToFront();
    updateInfoPanel(layer.feature.properties);
}

// ===== Reset Highlight =====
function resetHighlight(e) {
    geojsonLayer.resetStyle(e.target);
    resetInfoPanel();
}

// ===== Zoom to Feature =====
function zoomToFeature(e) {
    map.fitBounds(e.target.getBounds());
}

// ===== On Each Feature =====
function onEachFeature(feature, layer) {
    layer.on({
        mouseover: highlightFeature,
        mouseout: resetHighlight,
        click: zoomToFeature
    });

    // Create popup content
    const props = feature.properties;
    const popupContent = `
        <div class="popup-title">${props.village_x || props.village_key || 'N/A'}</div>
        <div class="popup-row">
            <span class="popup-label">Kecamatan:</span>
            <span class="popup-value">${props.sub_district_x || props.sub_key || 'N/A'}</span>
        </div>
        <div class="popup-row">
            <span class="popup-label">Laki-laki:</span>
            <span class="popup-value">${formatNumber(props.laki) || 'N/A'}</span>
        </div>
        <div class="popup-row">
            <span class="popup-label">Perempuan:</span>
            <span class="popup-value">${formatNumber(props.perempuan) || 'N/A'}</span>
        </div>
        <div class="popup-row">
            <span class="popup-label">Total:</span>
            <span class="popup-value">${formatNumber(props.total) || 'N/A'}</span>
        </div>
        <div class="popup-row">
            <span class="popup-label">Luas:</span>
            <span class="popup-value">${props.luas_km2 ? props.luas_km2.toFixed(2) + ' km²' : 'N/A'}</span>
        </div>
        <div class="popup-row">
            <span class="popup-label">Kepadatan:</span>
            <span class="popup-value">${props.kepadatan ? props.kepadatan + ' jiwa/km²' : 'N/A'}</span>
        </div>
    `;

    layer.bindPopup(popupContent);
}

// ===== Add GeoJSON Layer =====
function addGeoJSONLayer(data) {
    if (geojsonLayer) {
        map.removeLayer(geojsonLayer);
    }

    geojsonLayer = L.geoJSON(data, {
        style: style,
        onEachFeature: onEachFeature
    }).addTo(map);

    // Fit map to bounds with padding
    map.fitBounds(geojsonLayer.getBounds(), {
        padding: [20, 20]
    });
}

// ===== Update Info Panel =====
function updateInfoPanel(props) {
    const panel = document.getElementById('infoPanel');
    panel.innerHTML = `
        <h3>ℹ️ ${props.village_x || props.village_key || 'N/A'}</h3>
        <div class="info-row">
            <span class="info-label">Kecamatan</span>
            <span class="info-value">${props.sub_district_x || props.sub_key || 'N/A'}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Laki-laki</span>
            <span class="info-value">${formatNumber(props.laki) || 'N/A'}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Perempuan</span>
            <span class="info-value">${formatNumber(props.perempuan) || 'N/A'}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Total Penduduk</span>
            <span class="info-value">${formatNumber(props.total) || 'N/A'}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Luas Wilayah</span>
            <span class="info-value">${props.luas_km2 ? props.luas_km2.toFixed(2) + ' km²' : 'N/A'}</span>
        </div>
        <div class="info-row">
            <span class="info-label">Kepadatan</span>
            <span class="info-value">${props.kepadatan ? props.kepadatan + ' jiwa/km²' : 'N/A'}</span>
        </div>
    `;
}

// ===== Reset Info Panel =====
function resetInfoPanel() {
    const panel = document.getElementById('infoPanel');
    panel.innerHTML = `
        <h3>ℹ️ Informasi Desa</h3>
        <p>Klik pada peta untuk melihat informasi detail</p>
    `;
}

// ===== Create Legend =====
function createLegend() {
    const legend = document.getElementById('legend');
    const grades = [0, 100, 200, 500, 1000, 1500, 2000];
    const labels = [];

    for (let i = 0; i < grades.length; i++) {
        const from = grades[i];
        const to = grades[i + 1];

        labels.push(`
            <div class="legend-item">
                <div class="legend-color" style="background-color: ${getColor(from + 1)}"></div>
                <span class="legend-label">
                    ${from}${to ? '&ndash;' + to : '+'} jiwa/km²
                </span>
            </div>
        `);
    }

    // Add null value legend
    labels.push(`
        <div class="legend-item">
            <div class="legend-color" style="background-color: ${getColor(null)}"></div>
            <span class="legend-label">Data tidak tersedia</span>
        </div>
    `);

    legend.innerHTML = labels.join('');
}

// ===== Display Statistics =====
function displayStatistics(data) {
    let totalPopulation = 0;
    let totalMale = 0;
    let totalFemale = 0;
    let totalArea = 0;
    const districts = new Set();

    data.features.forEach(feature => {
        const props = feature.properties;

        if (props.total) totalPopulation += parseFloat(props.total) || 0;
        if (props.laki) totalMale += parseFloat(props.laki) || 0;
        if (props.perempuan) totalFemale += parseFloat(props.perempuan) || 0;
        if (props.luas_km2) totalArea += parseFloat(props.luas_km2) || 0;
        if (props.sub_district_x || props.sub_key) {
            districts.add(props.sub_district_x || props.sub_key);
        }
    });

    document.getElementById('totalVillages').textContent = formatNumber(data.features.length);
    document.getElementById('totalPopulation').textContent = formatNumber(totalPopulation);
    document.getElementById('totalMale').textContent = formatNumber(totalMale);
    document.getElementById('totalFemale').textContent = formatNumber(totalFemale);
    document.getElementById('totalDistricts').textContent = districts.size;
    document.getElementById('totalArea').textContent = totalArea.toFixed(2) + ' km²';
}

// ===== Populate District Filter =====
function populateDistrictFilter(data) {
    const districts = new Set();

    data.features.forEach(feature => {
        const district = feature.properties.sub_district_x || feature.properties.sub_key;
        if (district) districts.add(district);
    });

    const select = document.getElementById('districtFilter');
    const sortedDistricts = Array.from(districts).sort();

    sortedDistricts.forEach(district => {
        const option = document.createElement('option');
        option.value = district;
        option.textContent = district;
        select.appendChild(option);
    });

    // Add event listener
    select.addEventListener('change', function () {
        currentFilter = this.value;
        filterByDistrict(this.value);
    });
}

// ===== Filter by District =====
function filterByDistrict(district) {
    if (!allData) return;

    let filteredData;

    if (district === 'all') {
        filteredData = allData;
    } else {
        filteredData = {
            type: 'FeatureCollection',
            features: allData.features.filter(feature => {
                const featureDistrict = feature.properties.sub_district_x || feature.properties.sub_key;
                return featureDistrict === district;
            })
        };
    }

    addGeoJSONLayer(filteredData);
    displayTopVillages(filteredData);
}

// ===== Display Top Villages =====
function displayTopVillages(data) {
    const villages = data.features
        .filter(f => f.properties.kepadatan)
        .map(f => ({
            name: f.properties.village_x || f.properties.village_key,
            district: f.properties.sub_district_x || f.properties.sub_key,
            density: parseFloat(f.properties.kepadatan)
        }))
        .sort((a, b) => b.density - a.density)
        .slice(0, 5);

    const topList = document.getElementById('topVillages');

    if (villages.length === 0) {
        topList.innerHTML = '<p style="color: var(--text-muted); font-size: 0.875rem;">Data tidak tersedia</p>';
        return;
    }

    topList.innerHTML = villages.map((village, index) => `
        <div class="top-item">
            <div class="top-rank">${index + 1}</div>
            <div class="top-info">
                <span class="top-name">${village.name}</span>
                <span class="top-district">${village.district}</span>
            </div>
            <div class="top-value">${village.density.toFixed(0)}</div>
        </div>
    `).join('');
}

// ===== Format Number =====
function formatNumber(num) {
    if (!num || isNaN(num)) return '0';
    return parseFloat(num).toLocaleString('id-ID');
}

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', function () {
    initMap();
});
