import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

interface Practitioner {
  id: string | number;
  name?: string;
  lat?: number;
  long?: number;
}

type MapViewProps = {
  practitioners?: Practitioner[];
};

// Fix default icon issue in React-Leaflet
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

export default function MapVixew({ practitioners = [] }: MapViewProps) {
  // Default center: if practitioners exist, center on first; else fallback
  const defaultCenter = practitioners.length && practitioners[0].lat && practitioners[0].long
    ? [practitioners[0].lat, practitioners[0].long]
    : [40.7128, -74.0061];

  console.log(practitioners.length);
  return (
    <MapContainer 
      center={defaultCenter as [number, number]}
      zoom={10.5}
      style={{ height: "100vh", width: "100%" }}
    >
      {/* Base map layer */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
      />

      {/* Markers for each practitioner */}
      {practitioners.map(
        (p) =>
          p.lat != null && p.long != null ? (
            <Marker key={p.id} position={[p.lat, p.long]}>
              <Popup>
                {p.name || "Practitioner"}
              </Popup>
            </Marker>
          ) : null
      )}
    </MapContainer>
  );
}
