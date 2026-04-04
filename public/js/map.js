console.log("🔥 map.js loaded");

document.addEventListener("DOMContentLoaded", () => {

  // Default location (Delhi)
  const map = L.map('map').setView([28.6139, 77.2090], 10);

  // Map tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
  }).addTo(map);

  let userMarker;

  // 📍 Function: Get user's location
  function locateUser() {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        // Remove old marker if exists
        if (userMarker) {
          map.removeLayer(userMarker);
        }

        // Add new marker
        userMarker = L.marker([lat, lng])
          .addTo(map)
          .bindPopup("📍 You are here")
          .openPopup();

        // Zoom to location
        map.setView([lat, lng], 14);
      },
      (err) => {
        alert("Location access denied ❌");
        console.log(err);
      }
    );
  }

  // 📍 Button on map
  const locateControl = L.control({ position: "topright" });

  locateControl.onAdd = function () {
    const div = L.DomUtil.create("div", "leaflet-bar");

    div.innerHTML = `
      <button style="
        background: white;
        border: none;
        padding: 8px;
        cursor: pointer;
        font-size: 16px;
      ">📍</button>
    `;

    div.onclick = locateUser;

    return div;
  };

  locateControl.addTo(map);

});