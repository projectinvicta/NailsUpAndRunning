import { MapContainer, TileLayer, Marker, Circle } from "react-leaflet";
import L from "leaflet";

// Marker icon
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [20, 33],
  iconAnchor: [10, 33],
  popupAnchor: [0, -28],
  shadowSize: [33, 33]
});

// User location icon (blue)
const userIcon = new L.Icon({
  iconUrl: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iOCIgZmlsbD0iIzM2ODlkNiIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIzIi8+Cjwvc3ZnPg==",
  iconSize: [24, 24],
  iconAnchor: [12, 12]
});

interface MiniMapProps {
  toolLat: number;
  toolLng: number;
  userLat?: number;
  userLng?: number;
}

export function MiniMap({ toolLat, toolLng, userLat = 37.7749, userLng = -122.4194 }: MiniMapProps) {
  const center: [number, number] = [(toolLat + userLat) / 2, (toolLng + userLng) / 2];

  return (
    <div className="h-32 w-full rounded-lg overflow-hidden">
      <MapContainer
        center={center}
        zoom={14}
        className="h-full w-full"
        zoomControl={false}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* User location */}
        <Marker position={[userLat, userLng]} icon={userIcon} />
        <Circle
          center={[userLat, userLng]}
          radius={100}
          pathOptions={{ color: "#3689d6", fillColor: "#3689d6", fillOpacity: 0.2 }}
        />
        
        {/* Tool location */}
        <Marker position={[toolLat, toolLng]} icon={markerIcon} />
      </MapContainer>
    </div>
  );
}
