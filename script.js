// Diccionario de colores por provincia
const coloresProvincia = {
  "Araba/Álava": "#99ccff", 
  "Albacete": "#f9fafcff",
  "Alacant/Alicante": "#ffa0a0",
  "Almería": "#99ccff", 
  "Asturias": "#99ccff", 
  "Ávila": "#99ccff",
  "Badajoz": "#99ccff", 
  "Barcelona": "#ffa0a0", 
  "Burgos": "#99ccff",
  "Cáceres": "#99ccff", 
  "Cádiz": "#99ccff", 
  "Cantabria": "#99ccff",
  "Castelló/Castellón": "#ffa0a0", 
  "Ciudad Real": "#f9fafcff", 
  "Córdoba": "#99ccff",
  "A Coruña": "#99ccff", 
  "Cuenca": "#f9fafcff", 
  "Girona": "#99ccff",
  "Granada": "#99ccff", 
  "Guadalajara": "#f9fafcff", 
  "Gipuzkoa/Guipúzcoa": "#99ccff",
  "Huelva": "#99ccff", 
  "Huesca": "#99ccff", 
  "Illes Balears": "#ffa0a0",
  "Jaén": "#99ccff",
  "La Rioja": "#99ccff", 
  "León": "#99ccff", 
  "Lleida": "#99ccff",
  "Lugo": "#99ccff", 
  "Madrid": "#ffa0a0", 
  "Málaga": "#ffa0a0",
  "Murcia": "#ffa0a0", 
  "Navarra": "#99ccff", 
  "Ourense": "#99ccff",
  "Palencia": "#99ccff", 
  "Las Palmas": "#ffa0a0", 
  "Pontevedra": "#99ccff",
  "Salamanca": "#99ccff", 
  "Segovia": "#99ccff", 
  "Sevilla": "#ffa0a0",
  "Soria": "#99ccff", 
  "Tarragona": "#99ccff",
  "Santa Cruz De Tenerife": "#ffa0a0",
  "Teruel": "#ffa0a0", 
  "Toledo": "#f9fafcff", 
  "València/Valencia": "#ffa0a0",
  "Valladolid": "#99ccff", 
  "Bizkaia/Vizcaya": "#99ccff", 
  "Zamora": "#99ccff",
  "Zaragoza": "#99ccff"
};

const map = L.map('map', {
  zoomControl: true
}).setView([40.4, -3.7], 6);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18
}).addTo(map);

fetch("https://raw.githubusercontent.com/codeforgermany/click_that_hood/main/public/data/spain-provinces.geojson")
  .then(r => r.json())
  .then(data => {
    L.geoJSON(data, {
      style: feature => {
        const name = feature.properties.name;
        const color = coloresProvincia[name] || "#dddddd"; // color fallback
        return {
          color: "black",
          weight: 1,
          fillColor: color,
          fillOpacity: 0.85
        };
      },
      onEachFeature: (feature, layer) => {
        layer.bindTooltip(feature.properties.name, {sticky: true});
      }
    }).addTo(map);
  });
