import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Default marker icon fix for Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

const VehicleMap = ({ vehicleList }) => {
  if (!vehicleList || vehicleList.length === 0) return <p>No vehicles found</p>;

  const center = [vehicleList[0].latitude, vehicleList[0].longitude];

  return (
    <MapContainer
      center={center}
      zoom={15}
      style={{ width: "100%", height: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; OpenStreetMap contributors"
      />

      {vehicleList.map((vehicle) => (
        <Marker
          key={vehicle.truck_id}
          position={[vehicle.latitude, vehicle.longitude]}
        >
          <Popup>
            <strong>{vehicle.truck_no}</strong> <br />
            Status: {vehicle.status_display_text} <br />
            {vehicle.address}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default VehicleMap;
