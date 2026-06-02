import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import { Link } from "react-router-dom";
import "leaflet/dist/leaflet.css";

const MapView = ({ destinations }) => {
  return (
    <MapContainer
      center={[26.8206, 30.8025]}
      zoom={6}
      className="h-[650px] w-full rounded-3xl overflow-hidden"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {destinations.map((place) => (
        <Marker
          key={place.id}
          position={[place.lat, place.lng]}
        >
          <Popup>
            <div className="space-y-2">
              <h3 className="font-bold">
                {place.name}
              </h3>

              <p>{place.category}</p>

              <Link
                to={`/destinations/${place.id}`}
                className="text-blue-500 font-semibold"
              >
                View Details →
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default MapView;