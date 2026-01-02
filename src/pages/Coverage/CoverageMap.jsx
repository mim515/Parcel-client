import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function CoverageMap({ serviceCenters, mapRef, markerRefs }) {
  const bangladeshCenter = [23.685, 90.356];

  return (
    <div className="w-full z-1 bg-base-100   h-[700px] rounded-lg overflow-hidden shadow-lg">
      
      <MapContainer
        center={bangladeshCenter}
        zoom={8}
        scrollWheelZoom={true}
        className="w-full h-full"
        ref={mapRef}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />

        {serviceCenters.map((center, index) => (
          <Marker
            key={index}
            position={[center.latitude, center.longitude]}
            ref={(ref) => (markerRefs.current[index] = ref)}
          >
            <Popup>
              <div>
                <strong>{center.district}</strong> <br />
                {Array.isArray(center.covered_area)
                  ? center.covered_area.join(", ")
                  : "No data"}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
