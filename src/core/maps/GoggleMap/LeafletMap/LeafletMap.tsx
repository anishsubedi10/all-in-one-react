import { useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Polygon,
  useMapEvents,
} from 'react-leaflet';
import type { LatLngExpression, LatLngTuple, LeafletMouseEvent } from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface ClickHandlerProps {
  onClick: (latlng: LatLngTuple) => void;
}

function ClickHandler({ onClick }: ClickHandlerProps) {
  useMapEvents({
    click(e: LeafletMouseEvent) {
      onClick([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

function LeafletMap() {
  const [points, setPoints] = useState<LatLngTuple[]>([]);

  const handleMapClick = (latlng: LatLngTuple) => {
    setPoints((prev) => [...prev, latlng]);
  };

  const handleClear = () => {
    setPoints([]);
  };

  const center: LatLngExpression = [27.7172, 85.3240];

  return (
    <div>
      <MapContainer
        center={center}
        zoom={13}
        style={{ height: '400px', width: '100%' }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <ClickHandler onClick={handleMapClick} />

        {points.map((pos, i) => (
          <Marker key={i} position={pos} />
        ))}

        {/* {points.length >= 2 && <Polyline positions={points} color="green" />}
        {points.length >= 3 && <Polygon positions={points} color="blue" />} */}

        {points.length >= 2 && <Polyline positions={points} color="green" />}
        {/* {points.length >= 3 && <Polygon positions={points} color="blue" />} */}
      </MapContainer>

      <button onClick={handleClear}>Clear</button>

      <pre>{JSON.stringify(points, null, 2)}</pre>
    </div>
  );
}

export default LeafletMap;