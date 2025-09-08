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
  selectedProviderId?: string | number | null;
  onSelectProvider?: (id: string | number) => void;
};

// Fix default icon issue in React-Leaflet

// Custom marker icons
const grayIcon = new L.Icon({
  iconUrl: "/leaflet-markers/marker-icon-grey.png",
  iconRetinaUrl: "/leaflet-markers/marker-icon-2x-grey.png",
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const blueIcon = new L.Icon({
  iconUrl: "/leaflet-markers/marker-icon-yellow.png",
  iconRetinaUrl: "/leaflet-markers/marker-icon-2x-blue.png",
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

export default function MapView({ practitioners = [], selectedProviderId, onSelectProvider }: MapViewProps) {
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
        url={`https://api.mapbox.com/styles/v1/mapbox/streets-v12/tiles/{z}/{x}/{y}?access_token=${mapboxToken}`}
        attribution='&copy; <a href="https://www.mapbox.com/about/maps/">Mapbox</a> &copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />

      {/* Markers for each practitioner */}
      {practitioners.map(
        (p) =>
          p.lat != null && p.long != null ? (
            <Marker
              key={p.id}
              position={[p.lat, p.long]}
              icon={selectedProviderId === p.id ? blueIcon : grayIcon}
              zIndexOffset={selectedProviderId === p.id ? 1000 : 0}
              eventHandlers={onSelectProvider ? {
                click: () => onSelectProvider(p.id)
              } : undefined}
            >
            </Marker>
          ) : null
      )}
    </MapContainer>
  );
}
