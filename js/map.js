let safetyMap;
const markerLayer = L.layerGroup();
function markerIcon(category){
  return L.divIcon({className:'',html:`<div class="custom-marker ${category}"></div>`,iconSize:[17,17],iconAnchor:[8,8]});
}
function initMap(){
  safetyMap=L.map('map').setView([17.3850,78.4867],12);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(safetyMap);
  markerLayer.addTo(safetyMap);
  addMarker({category:'positive',place:'Sample: Public library area',description:'Illustrative sample marker. Replace with real community-submitted information.',lat:17.3850,lng:78.4867});
  addMarker({category:'caution',place:'Sample: Transit area',description:'Illustrative sample marker only; not a verified assessment.',lat:17.402,lng:78.475});
  addMarker({category:'concern',place:'Sample: Main road',description:'Illustrative sample marker only; not a verified assessment.',lat:17.372,lng:78.50});
}
function addMarker(report){
  if(!safetyMap)return;
  const marker=L.marker([Number(report.lat),Number(report.lng)],{icon:markerIcon(report.category)});
  marker.bindPopup(`<div class="map-popup"><strong>${escapeHtml(report.place)}</strong><p>${escapeHtml(report.description)}</p><small>${categoryLabel(report.category)} · Community-submitted</small></div>`);
  marker.addTo(markerLayer);
}
function clearReportMarkers(){markerLayer.clearLayers()}
function escapeHtml(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function searchMap(){
 const q=document.getElementById('locationSearch').value.trim();
 if(!q)return;
 fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=1`)
  .then(r=>r.json()).then(data=>{if(data.length)safetyMap.setView([Number(data[0].lat),Number(data[0].lon)],14);else alert('Location not found. Try another search.')})
  .catch(()=>alert('Search is unavailable. Check your internet connection.'));
}
